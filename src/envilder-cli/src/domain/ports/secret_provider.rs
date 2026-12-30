use std::collections::HashMap;

use envilder_core::domain::secret_existence::SecretExistenceStatus;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ProviderError {
    CredentialsExpired,
    /// The SSO session of the profile has to be signed in again.
    SsoSessionExpired {
        profile: Option<String>,
    },
    /// Why one operation failed, without the secret path or value.
    Failed(String),
}

#[derive(Debug, Clone, PartialEq)]
pub struct SecretExistence {
    pub status: SecretExistenceStatus,
    pub reason: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ProviderIdentity {
    pub account: Option<String>,
    pub region: Option<String>,
}

pub trait SecretProvider {
    fn identity(&self) -> ProviderIdentity;

    /// One result per path, in the order of the paths. `None` is a secret
    /// that does not exist.
    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>>;

    /// One result per path and value, in their order.
    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>>;

    /// Checks distinct paths without reading any value.
    fn check_secrets_exist(
        &self,
        paths: &[String],
    ) -> Result<HashMap<String, SecretExistence>, ProviderError>;
}

pub trait SecretProviderFactory {
    fn create(&self, profile: Option<&str>) -> Box<dyn SecretProvider>;
}
