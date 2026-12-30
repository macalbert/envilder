use crate::application::map_file::read_map_file::Mapping;
use crate::domain::cli_error::CliError;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_existence::{RemoteKeyCheck, SecretExistence, SecretExistenceStatus};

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
        .map_err(|_| CliError::ExpiredCredentials)?;
    Ok(mappings
        .into_iter()
        .map(|mapping| RemoteKeyCheck {
            existence: existence
                .get(&mapping.path)
                .cloned()
                .unwrap_or_else(no_result),
            variable: mapping.variable,
            path: mapping.path,
        })
        .collect())
}

fn no_result() -> SecretExistence {
    SecretExistence {
        status: SecretExistenceStatus::ProviderError,
        reason: Some("The provider returned no result for this secret.".to_owned()),
    }
}
