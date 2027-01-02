use envilder_core::domain::env_file::EnvFileEntry;
use envilder_core::domain::env_file_update::update_env_file;
use envilder_core::domain::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name,
};

use crate::application::map_file::read_map_file::read_map_file_mappings;
use crate::application::secrets::fetch_secrets::fetch_secrets;
use crate::domain::cli_error::CliError;
use crate::domain::portable_env_file_name::{
    is_portable_env_file_name, non_portable_env_file_names_message,
};
use crate::domain::ports::file_store::{FileError, FileStore};
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_outcome::SecretOutcome;

pub enum PullEvent<'a> {
    Resolved(&'a [SecretOutcome]),
    Warning(&'a str),
    Failure(&'a str),
}

pub struct PullSummary {
    pub resolved: usize,
    pub total: usize,
}

pub fn pull_secrets_to_env(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file_path: &str,
    report: &mut dyn FnMut(PullEvent),
) -> Result<PullSummary, CliError> {
    let mappings = read_map_file_mappings(files, map_path)?;
    let outcomes = fetch_secrets(provider, &mappings)?;
    report(PullEvent::Resolved(&outcomes));
    let failures: Vec<_> = outcomes
        .iter()
        .filter_map(|outcome| match outcome {
            SecretOutcome::Failed(failure) => Some(failure.clone()),
            _ => None,
        })
        .collect();
    if !failures.is_empty() {
        return Err(CliError::SecretsFetch(failures));
    }
    let resolved: Vec<EnvFileEntry> = outcomes
        .iter()
        .filter_map(|outcome| match outcome {
            SecretOutcome::Resolved { variable, value } => Some(EnvFileEntry {
                key: variable.clone(),
                value: value.encode_utf16().collect(),
            }),
            _ => None,
        })
        .collect();
    save(files, env_file_path, &resolved, report)?;
    Ok(PullSummary {
        resolved: resolved.len(),
        total: mappings.len(),
    })
}

fn save(
    files: &dyn FileStore,
    path: &str,
    variables: &[EnvFileEntry],
    report: &mut dyn FnMut(PullEvent),
) -> Result<(), CliError> {
    if let Some(invalid) = variables
        .iter()
        .find(|it| !is_valid_environment_variable_name(&it.key))
    {
        return Err(CliError::InvalidArgument(
            invalid_environment_variable_name_message(&invalid.key),
        ));
    }
    let non_portable: Vec<&str> = variables
        .iter()
        .map(|it| it.key.as_str())
        .filter(|name| !is_portable_env_file_name(name))
        .collect();
    if !non_portable.is_empty() {
        report(PullEvent::Warning(&non_portable_env_file_names_message(
            &non_portable,
        )));
    }
    let existing = match files.load(path) {
        Ok(content) => Some(content.encode_utf16().collect::<Vec<u16>>()),
        Err(FileError::NotFound(_)) => None,
        Err(FileError::Other(reason)) => {
            return Err(environment_file_failure(
                format!("Failed to read environment file: {reason}"),
                report,
            ));
        }
    };
    let content = update_env_file(existing.as_deref(), variables)
        .map_err(|problem| CliError::EnvironmentFile(problem.message()))?;
    files
        .save(path, &String::from_utf16_lossy(&content))
        .map_err(|error| {
            environment_file_failure(
                format!("Failed to write environment file: {}", error.reason()),
                report,
            )
        })
}

fn environment_file_failure(message: String, report: &mut dyn FnMut(PullEvent)) -> CliError {
    report(PullEvent::Failure(&message));
    CliError::EnvironmentFile(message)
}
