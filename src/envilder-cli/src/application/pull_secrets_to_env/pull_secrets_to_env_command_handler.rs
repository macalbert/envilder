use std::collections::HashMap;

use envilder_core::domain::env_file::{EnvFileEntry, parse_env_file_entries};
use envilder_core::domain::env_file_update::update_env_file;
use envilder_core::domain::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name,
};
use envilder_core::domain::json_document::JsonValue;

use crate::application::map_file::read_map_file::read_map_file_mappings;
use crate::application::secrets::fetch_secrets::fetch_secrets;
use crate::domain::cli_error::CliError;
use crate::domain::javascript_object::as_javascript_object;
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

/// Writes the secrets of the map file into the env file. A secret that could
/// not be fetched stops the run before anything is written.
pub fn pull_secrets_to_env(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file_path: &str,
    report: &mut dyn FnMut(PullEvent),
) -> Result<PullSummary, CliError> {
    let mappings = read_map_file_mappings(files, map_path)?;
    let current = read_current_variables(files, env_file_path)?;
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
    let resolved: Vec<(&str, &str)> = outcomes
        .iter()
        .filter_map(|outcome| match outcome {
            SecretOutcome::Resolved { variable, value } => {
                Some((variable.as_str(), value.as_str()))
            }
            _ => None,
        })
        .collect();
    save(files, env_file_path, merge(current, &resolved), report)?;
    Ok(PullSummary {
        resolved: resolved.len(),
        total: mappings.len(),
    })
}

fn read_current_variables(
    files: &dyn FileStore,
    path: &str,
) -> Result<Vec<EnvFileEntry>, CliError> {
    let content = match files.load(path) {
        Ok(content) => content,
        Err(FileError::NotFound(_)) => return Ok(Vec::new()),
        Err(FileError::Other(reason)) => return Err(CliError::EnvironmentFile(reason)),
    };
    let units: Vec<u16> = content.encode_utf16().collect();
    Ok(parse_env_file_entries(&units)
        .into_iter()
        .filter(|entry| entry.key != "__proto__")
        .collect())
}

/// The variables of the file with the resolved secrets assigned over them.
fn merge(current: Vec<EnvFileEntry>, resolved: &[(&str, &str)]) -> Vec<EnvFileEntry> {
    let mut latest: HashMap<String, usize> = HashMap::new();
    let mut entries: Vec<(Vec<u16>, JsonValue)> = Vec::new();
    let current = current.into_iter().map(|it| (it.key, it.value));
    let resolved = resolved.iter().map(|(variable, value)| {
        let value: Vec<u16> = value.encode_utf16().collect();
        ((*variable).to_owned(), value)
    });
    for (key, value) in current.chain(resolved) {
        let units: Vec<u16> = key.encode_utf16().collect();
        let value = JsonValue::Text(value);
        if let Some(&index) = latest.get(&key) {
            entries[index].1 = value;
            continue;
        }
        latest.insert(key, entries.len());
        entries.push((units, value));
    }
    as_javascript_object(entries)
        .into_iter()
        .filter_map(|(key, value)| {
            let JsonValue::Text(value) = value else {
                return None;
            };
            Some(EnvFileEntry { key, value })
        })
        .collect()
}

fn save(
    files: &dyn FileStore,
    path: &str,
    variables: Vec<EnvFileEntry>,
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
    let content = update_env_file(existing.as_deref(), &variables)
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
