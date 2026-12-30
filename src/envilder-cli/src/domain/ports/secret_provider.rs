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
    /// A failure whose message a write reports as it is.
    Reported(String),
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
    /// `None` when the provider has no account to name before it is used.
    fn identity(&self) -> Option<ProviderIdentity>;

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

/// The provider a run chose, with what only that provider needs.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum ProviderChoice<'a> {
    Aws { profile: Option<&'a str> },
    Azure { vault_url: &'a str },
}

pub trait SecretProviderFactory {
    /// Fails with the message of a configuration the provider cannot start with.
    fn create(&self, choice: ProviderChoice) -> Result<Box<dyn SecretProvider>, String>;
}
