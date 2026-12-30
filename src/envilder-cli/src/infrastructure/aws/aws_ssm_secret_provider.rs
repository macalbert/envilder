use std::cell::OnceCell;
use std::collections::HashMap;
use std::future::Future;

use aws_sdk_ssm::Client;
use aws_sdk_ssm::types::ParameterType;
use envilder_core::domain::secret_existence::SecretExistenceStatus;
use tokio::runtime::Runtime;
use tokio::task::JoinSet;

use super::aws_failure::AwsFailure;
use super::aws_session::AwsSession;
use crate::domain::ports::secret_provider::{
    ProviderError, ProviderIdentity, SecretExistence, SecretProvider,
};

/// `GetParameters` accepts at most 10 names per call.
const BATCH_SIZE: usize = 10;

/// Failures of a whole `GetParameters` call caused by one of its names.
const PER_NAME_CODES: [&str; 2] = ["AccessDeniedException", "ValidationException"];

/// Systems Manager Parameter Store. Nothing is contacted until the first use.
pub struct AwsSsmSecretProvider {
    runtime: Runtime,
    profile: Option<String>,
    session: OnceCell<AwsSession>,
}

impl AwsSsmSecretProvider {
    pub fn new(profile: Option<String>) -> Self {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .expect("the async runtime starts");
        Self {
            runtime,
            profile,
            session: OnceCell::new(),
        }
    }

    fn session(&self) -> &AwsSession {
        self.session.get_or_init(|| {
            self.runtime
                .block_on(AwsSession::open(self.profile.as_deref()))
        })
    }
}

impl SecretProvider for AwsSsmSecretProvider {
    fn identity(&self) -> Option<ProviderIdentity> {
        let session = self.session();
        Some(ProviderIdentity {
            account: self.runtime.block_on(session.account()),
            region: Some(session.region.clone()),
        })
    }

    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>> {
        let connection = match &self.session().connection {
            Ok(connection) => connection,
            Err(failure) => return for_each(paths.len(), Err(failure.clone())),
        };
        let reads = paths
            .iter()
            .map(|path| read(connection.ssm.clone(), path.clone()));
        self.runtime.block_on(all(reads))
    }

    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>> {
        let connection = match &self.session().connection {
            Ok(connection) => connection,
            Err(failure) => return for_each(secrets.len(), Err(failure.clone())),
        };
        let writes = secrets
            .iter()
            .map(|(path, value)| write(connection.ssm.clone(), path.clone(), value.clone()));
        self.runtime.block_on(all(writes))
    }

    fn check_secrets_exist(
        &self,
        paths: &[String],
    ) -> Result<HashMap<String, SecretExistence>, ProviderError> {
        let connection = match &self.session().connection {
            Ok(connection) => connection,
            Err(failure) => return same_for_all(paths, failure.clone()),
        };
        let mut results = HashMap::new();
        for batch in paths.chunks(BATCH_SIZE) {
            let checked = self
                .runtime
                .block_on(check_batch(&connection.ssm, batch.to_vec()))?;
            results.extend(checked);
        }
        Ok(results)
    }
}

fn for_each<T>(count: usize, failure: Result<T, AwsFailure>) -> Vec<Result<T, ProviderError>>
where
    T: Clone,
{
    (0..count)
        .map(|_| failure.clone().map_err(AwsFailure::into_provider_error))
        .collect()
}

fn same_for_all(
    paths: &[String],
    failure: AwsFailure,
) -> Result<HashMap<String, SecretExistence>, ProviderError> {
    let existence = failure.into_existence()?;
    Ok(paths
        .iter()
        .map(|path| (path.clone(), existence.clone()))
        .collect())
}

/// Runs every operation at once and keeps their order.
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

async fn read(client: Client, path: String) -> Result<Option<String>, ProviderError> {
    let sent = client
        .get_parameter()
        .name(path)
        .with_decryption(true)
        .send()
        .await;
    match sent {
        Ok(output) => Ok(output
            .parameter()
            .and_then(|parameter| parameter.value())
            .map(str::to_owned)),
        Err(error) => {
            let failure = AwsFailure::of(error);
            if failure.has_code("ParameterNotFound") {
                return Ok(None);
            }
            Err(failure.into_provider_error())
        }
    }
}

async fn write(client: Client, path: String, value: String) -> Result<(), ProviderError> {
    client
        .put_parameter()
        .name(path)
        .value(value)
        .r#type(ParameterType::SecureString)
        .overwrite(true)
        .send()
        .await
        .map(|_| ())
        .map_err(|error| AwsFailure::of(error).into_provider_error())
}

async fn check_batch(
    client: &Client,
    batch: Vec<String>,
) -> Result<Vec<(String, SecretExistence)>, ProviderError> {
    let failure = match check_names(client.clone(), batch.clone()).await {
        Ok(checked) => return Ok(checked),
        Err(failure) => failure,
    };
    if batch.len() > 1 && PER_NAME_CODES.iter().any(|code| failure.has_code(code)) {
        let checks = batch
            .into_iter()
            .map(|name| check_name(client.clone(), name));
        return all(checks).await.into_iter().collect();
    }
    let existence = failure.into_existence()?;
    Ok(batch
        .into_iter()
        .map(|name| (name, existence.clone()))
        .collect())
}

async fn check_name(
    client: Client,
    name: String,
) -> Result<(String, SecretExistence), ProviderError> {
    let existence = match check_names(client, vec![name.clone()]).await {
        Ok(mut checked) => checked.remove(0).1,
        Err(failure) => failure.into_existence()?,
    };
    Ok((name, existence))
}

/// Never asks for decryption: the values are not read.
async fn check_names(
    client: Client,
    names: Vec<String>,
) -> Result<Vec<(String, SecretExistence)>, AwsFailure> {
    let output = client
        .get_parameters()
        .set_names(Some(names.clone()))
        .with_decryption(false)
        .send()
        .await
        .map_err(AwsFailure::of)?;
    let missing = output.invalid_parameters();
    Ok(names
        .into_iter()
        .map(|name| {
            let status = existence_of(&name, missing);
            let existence = SecretExistence {
                status,
                reason: None,
            };
            (name, existence)
        })
        .collect())
}

fn existence_of(name: &str, missing: &[String]) -> SecretExistenceStatus {
    if missing.iter().any(|it| it == name) {
        return SecretExistenceStatus::Missing;
    }
    SecretExistenceStatus::Exists
}
