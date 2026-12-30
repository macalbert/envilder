use std::env;
use std::sync::Arc;

use azure_core::http::HttpClient;

use super::azure_key_vault_secret_provider::AzureKeyVaultSecretProvider;
use super::credentials::challenge_tenant::{ChallengeTenant, TenantRecorder};
use super::credentials::default_credential;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::infrastructure::http_client::http_client;

/// Signs in as `DefaultAzureCredential` of the Node.js CLI does. Nothing is
/// contacted until the first use.
pub fn azure_secret_provider(vault_url: &str) -> Result<Box<dyn SecretProvider>, String> {
    let environment = |name: &str| env::var(name).ok().filter(|value| !value.is_empty());
    let http: Arc<dyn HttpClient> = Arc::new(http_client()?);
    let tenant = ChallengeTenant::default();
    let credential = default_credential(environment, http.clone(), tenant.clone())?;
    let transport = Arc::new(TenantRecorder::new(http, tenant));
    Ok(Box::new(AzureKeyVaultSecretProvider::new(
        vault_url,
        Arc::new(credential),
        transport,
    )))
}
