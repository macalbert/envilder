use envilder_core::domain::secret_existence::SecretExistenceStatus;
use envilder_core::domain::validation_report::RemoteKeyCheck;

use crate::application::map_file::read_map_file::Mapping;
use crate::domain::cli_error::CliError;
use crate::domain::ports::secret_provider::{ProviderError, SecretExistence, SecretProvider};
use crate::domain::utf16::units;

/// Whether the secret of every mapping exists, without reading any value.
pub fn validate_remote_keys(
    provider: &dyn SecretProvider,
    mappings: Vec<Mapping>,
) -> Result<Vec<RemoteKeyCheck>, CliError> {
    let mut distinct: Vec<String> = Vec::new();
    for mapping in &mappings {
        if !distinct.contains(&mapping.path) {
            distinct.push(mapping.path.clone());
        }
    }
    let existence = provider
        .check_secrets_exist(&distinct)
        .map_err(|error| match error {
            ProviderError::SsoSessionExpired { profile } => CliError::sso_session_expired(profile),
            _ => CliError::ExpiredCredentials,
        })?;
    Ok(mappings
        .into_iter()
        .map(|mapping| {
            let found = existence
                .get(&mapping.path)
                .cloned()
                .unwrap_or_else(no_result);
            RemoteKeyCheck {
                variable: units(&mapping.variable),
                path: units(&mapping.path),
                status: found.status,
                reason: found.reason.as_deref().map(units),
            }
        })
        .collect())
}

fn no_result() -> SecretExistence {
    SecretExistence {
        status: SecretExistenceStatus::ProviderError,
        reason: Some("The provider returned no result for this secret.".to_owned()),
    }
}
