use std::cell::RefCell;
use std::collections::{HashMap, HashSet};
use std::future::Future;
use std::sync::Arc;

use azure_core::credentials::TokenCredential;
use azure_core::http::{ExponentialRetryOptions, HttpClient, RetryOptions, Transport};
use azure_core::time::Duration;
use azure_security_keyvault_secrets::models::SetSecretParameters;
use azure_security_keyvault_secrets::{ResourceExt, SecretClient, SecretClientOptions};
use envilder_core::domain::secret_existence::SecretExistenceStatus;
use futures::TryStreamExt;
use percent_encoding::{AsciiSet, NON_ALPHANUMERIC, utf8_percent_encode};
use tokio::runtime::Runtime;
use tokio::task::JoinSet;
use url::Url;

use super::key_vault_failure::{is_not_found, listing_failure, reason};
use super::secret_names::SecretNames;
use crate::domain::ports::secret_provider::{
    ProviderError, ProviderIdentity, SecretExistence, SecretProvider,
};

/// What `encodeURIComponent` leaves as it is.
const SEGMENT: &AsciiSet = &NON_ALPHANUMERIC
    .remove(b'-')
    .remove(b'_')
    .remove(b'.')
    .remove(b'!')
    .remove(b'~')
    .remove(b'*')
    .remove(b'\'')
    .remove(b'(')
    .remove(b')');

const MAX_RETRIES: u32 = 3;
const FIRST_RETRY_DELAY: Duration = Duration::seconds(1);

pub struct AzureKeyVaultSecretProvider {
    runtime: Runtime,
    client: Result<Arc<SecretClient>, String>,
    names: RefCell<SecretNames>,
}

impl AzureKeyVaultSecretProvider {
    pub fn new(
        vault_url: &str,
        credential: Arc<dyn TokenCredential>,
        transport: Arc<dyn HttpClient>,
    ) -> Self {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .expect("the async runtime starts");
        let mut options = SecretClientOptions::default();
        options.client_options.transport = Some(Transport::new(transport));
        options.client_options.retry = RetryOptions::exponential(ExponentialRetryOptions {
            initial_delay: FIRST_RETRY_DELAY,
            max_retries: MAX_RETRIES,
            ..Default::default()
        });
        let client = check_address(vault_url).and_then(|()| {
            SecretClient::new(vault_url, credential, Some(options))
                .map(Arc::new)
                .map_err(|error| reason(&error))
        });
        Self {
            runtime,
            client,
            names: RefCell::default(),
        }
    }

    fn segment(&self, reference: &str) -> Result<String, String> {
        let name = self.names.borrow_mut().resolve(reference)?;
        Ok(utf8_percent_encode(&name, SEGMENT).to_string())
    }
}

/// The SDK repeats the whole address in its error, credentials included.
fn check_address(vault_url: &str) -> Result<(), String> {
    if Url::parse(vault_url).is_ok_and(|it| it.scheme() == "https") {
        return Ok(());
    }
    Err(
        "Invalid vault URL: it must be an https address, such as https://my-vault.vault.azure.net."
            .to_owned(),
    )
}

impl SecretProvider for AzureKeyVaultSecretProvider {
    fn identity(&self) -> Option<ProviderIdentity> {
        None
    }

    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>> {
        let reads = paths.iter().map(|path| {
            let request = self.segment(path).and_then(|segment| {
                let client = self.client.clone()?;
                Ok((client, segment))
            });
            async move {
                let (client, segment) = request.map_err(ProviderError::Failed)?;
                read(&client, &segment).await
            }
        });
        self.runtime.block_on(all(reads))
    }

    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>> {
        let writes = secrets.iter().map(|(path, value)| {
            let request = self.segment(path).and_then(|segment| {
                let client = self.client.clone()?;
                Ok((client, segment))
            });
            let value = value.clone();
            async move {
                let (client, segment) = request.map_err(ProviderError::Reported)?;
                write(&client, &segment, value).await
            }
        });
        self.runtime.block_on(all(writes))
    }

    /// A disabled secret cannot be read, so it counts as missing.
    fn check_secrets_exist(
        &self,
        paths: &[String],
    ) -> Result<HashMap<String, SecretExistence>, ProviderError> {
        let mut results = HashMap::new();
        let mut wanted = Vec::new();
        for path in paths {
            match self.names.borrow_mut().resolve(path) {
                Ok(name) => wanted.push((path.clone(), name.to_lowercase())),
                Err(message) => {
                    let unusable = SecretExistence {
                        status: SecretExistenceStatus::ProviderError,
                        reason: Some(message),
                    };
                    results.insert(path.clone(), unusable);
                }
            }
        }
        if wanted.is_empty() {
            return Ok(results);
        }
        let listed = self.list();
        for (path, name) in wanted {
            let found = match &listed {
                Ok(enabled) => SecretExistence {
                    status: presence(enabled, &name),
                    reason: None,
                },
                Err(failure) => failure.clone(),
            };
            results.insert(path, found);
        }
        Ok(results)
    }
}

impl AzureKeyVaultSecretProvider {
    fn list(&self) -> Result<HashSet<String>, SecretExistence> {
        let client = self.client.as_ref().map_err(|message| SecretExistence {
            status: SecretExistenceStatus::ProviderError,
            reason: Some(message.clone()),
        })?;
        self.runtime
            .block_on(enabled_names(client))
            .map_err(|error| listing_failure(&error))
    }
}

fn presence(enabled: &HashSet<String>, name: &str) -> SecretExistenceStatus {
    if enabled.contains(name) {
        return SecretExistenceStatus::Exists;
    }
    SecretExistenceStatus::Missing
}

async fn enabled_names(client: &SecretClient) -> azure_core::Result<HashSet<String>> {
    let mut listed = client.list_secret_properties(None)?;
    let mut enabled = HashSet::new();
    while let Some(properties) = listed.try_next().await? {
        if properties.attributes.as_ref().and_then(|it| it.enabled) == Some(false) {
            continue;
        }
        enabled.insert(properties.resource_id()?.name.to_lowercase());
    }
    Ok(enabled)
}

async fn read(client: &SecretClient, segment: &str) -> Result<Option<String>, ProviderError> {
    let failed = |error: &azure_core::Error| ProviderError::Failed(reason(error));
    let response = match client.get_secret(segment, None).await {
        Ok(response) => response,
        Err(error) if is_not_found(&error) => return Ok(None),
        Err(error) => return Err(failed(&error)),
    };
    let secret = response.into_model().map_err(|error| failed(&error))?;
    Ok(secret.value)
}

async fn write(client: &SecretClient, segment: &str, value: String) -> Result<(), ProviderError> {
    let failed = |error: azure_core::Error| ProviderError::Reported(reason(&error));
    let parameters = SetSecretParameters {
        value: Some(value),
        ..SetSecretParameters::default()
    };
    let body = parameters.try_into().map_err(failed)?;
    client
        .set_secret(segment, body, None)
        .await
        .map(|_| ())
        .map_err(failed)
}

async fn all<T: Send + 'static>(
    operations: impl Iterator<Item = impl Future<Output = T> + Send + 'static>,
) -> Vec<T> {
    let mut running = JoinSet::new();
    for (index, operation) in operations.enumerate() {
        running.spawn(async move { (index, operation.await) });
    }
    let mut finished = running.join_all().await;
    finished.sort_by_key(|(index, _)| *index);
    finished.into_iter().map(|(_, result)| result).collect()
}
