use std::collections::HashMap;

use envilder_core::domain::secret_existence::SecretExistenceStatus;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ProviderError {
    CredentialsExpired,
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

    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>>;

    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>>;

    fn check_secrets_exist(
        &self,
        paths: &[String],
    ) -> Result<HashMap<String, SecretExistence>, ProviderError>;
}

pub trait SecretProviderFactory {
    fn create(&self, profile: Option<&str>) -> Box<dyn SecretProvider>;
}
