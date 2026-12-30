use envilder_core::domain::env_file_comparison::{
    EnvValueComparison, RemoteReading, compare_env_value,
};
use envilder_core::domain::secret_resolution::UnresolvedReason;

use super::env_file::read_env_file_entries;
use crate::application::map_file::read_map_file::{Mapping, read_map_file_mappings};
use crate::application::secrets::fetch_secrets::fetch_secrets;
use crate::domain::cli_error::CliError;
use crate::domain::ports::file_store::FileStore;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_outcome::SecretOutcome;
use crate::domain::utf16::units;

#[derive(Debug, Clone, PartialEq)]
pub struct ValueCheck {
    pub variable: String,
    pub comparison: EnvValueComparison,
}

/// Compares the env file value of each of `variables` with its secret.
pub fn compare_env_file_values(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file_path: &str,
    variables: &[String],
) -> Result<Vec<ValueCheck>, CliError> {
    let mappings = read_map_file_mappings(files, map_path)?;
    let entries = read_env_file_entries(files, env_file_path)?;
    let selected: Vec<Mapping> = mappings
        .into_iter()
        .filter(|it| variables.contains(&it.variable))
        .collect();
    Ok(fetch_secrets(provider, &selected)?
        .into_iter()
        .map(|outcome| {
            let variable = outcome.variable().to_owned();
            let comparison = compare_env_value(&entries, &variable, &remote_reading(outcome));
            ValueCheck {
                variable,
                comparison,
            }
        })
        .collect())
}

fn remote_reading(outcome: SecretOutcome) -> RemoteReading {
    match outcome {
        SecretOutcome::Resolved { value, .. } => RemoteReading::Read(units(&value)),
        SecretOutcome::Unresolved {
            reason: UnresolvedReason::Empty,
            ..
        } => RemoteReading::Read(Vec::new()),
        SecretOutcome::Unresolved {
            reason: UnresolvedReason::NotFound,
            ..
        } => RemoteReading::Absent,
        SecretOutcome::Failed(failure) => RemoteReading::Failed(units(&failure.reason)),
    }
}
