use std::collections::HashMap;

use envilder_core::domain::env_file::parse_env_file_entries;

use crate::application::map_file::read_map_file::{Mapping, read_map_file_mappings};
use crate::domain::cli_error::CliError;
use crate::domain::ports::file_store::{FileError, FileStore};
use crate::domain::ports::secret_provider::{ProviderError, SecretProvider};
use crate::domain::secret_mask::{mask_secret_path, mask_secret_value};

/// What happened, in order. Paths and values are already masked.
pub enum PushEnvEvent<'a> {
    Started,
    LoadingMapFile,
    LoadingEnvFile,
    Loaded {
        mappings: usize,
        variables: usize,
    },
    MissingVariable(&'a str),
    Validated {
        variables: usize,
        secrets: usize,
    },
    Processing {
        secrets: usize,
    },
    Pushed {
        variables: &'a [String],
        value: String,
        path: String,
    },
}

struct Push {
    path: String,
    value: String,
    variables: Vec<String>,
}

/// Pushes the env file value of every mapping to its secret, one write per
/// secret. Variables sharing a secret must hold the same value.
pub fn push_env_to_secrets(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file_path: &str,
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<(), CliError> {
    report(PushEnvEvent::Started);
    report(PushEnvEvent::LoadingMapFile);
    let mappings = read_map_file_mappings(files, map_path)?;
    report(PushEnvEvent::LoadingEnvFile);
    let variables = read_variables(files, env_file_path)?;
    report(PushEnvEvent::Loaded {
        mappings: mappings.len(),
        variables: variables.len(),
    });
    let pushes = group_by_path(&mappings, &variables, report)?;
    report(PushEnvEvent::Validated {
        variables: mappings.len(),
        secrets: pushes.len(),
    });
    report(PushEnvEvent::Processing {
        secrets: pushes.len(),
    });
    push(provider, &pushes, report)
}

fn read_variables(files: &dyn FileStore, path: &str) -> Result<HashMap<String, String>, CliError> {
    let content = match files.load(path) {
        Ok(content) => content,
        Err(FileError::NotFound(_)) => return Ok(HashMap::new()),
        Err(FileError::Other(reason)) => return Err(CliError::EnvironmentFile(reason)),
    };
    let units: Vec<u16> = content.encode_utf16().collect();
    Ok(parse_env_file_entries(&units)
        .into_iter()
        .filter(|entry| entry.key != "__proto__")
        .map(|entry| (entry.key, String::from_utf16_lossy(&entry.value)))
        .collect())
}

fn group_by_path(
    mappings: &[Mapping],
    variables: &HashMap<String, String>,
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<Vec<Push>, CliError> {
    let mut pushes: Vec<Push> = Vec::new();
    for mapping in mappings {
        let Some(value) = variables.get(&mapping.variable) else {
            report(PushEnvEvent::MissingVariable(&mapping.variable));
            continue;
        };
        let Some(existing) = pushes.iter_mut().find(|it| it.path == mapping.path) else {
            pushes.push(Push {
                path: mapping.path.clone(),
                value: value.clone(),
                variables: vec![mapping.variable.clone()],
            });
            continue;
        };
        if existing.value != *value {
            return Err(conflicting_values(existing, mapping, value));
        }
        existing.variables.push(mapping.variable.clone());
    }
    Ok(pushes)
}

fn conflicting_values(existing: &Push, mapping: &Mapping, value: &str) -> CliError {
    CliError::InvalidArgument(format!(
        "Conflicting values for secret path '{}': '{}' has value '{}' but '{}' has value '{}'",
        mask_secret_path(&mapping.path),
        existing.variables[0],
        mask_secret_value(&existing.value),
        mapping.variable,
        mask_secret_value(value),
    ))
}

/// Every write runs; the ones that succeeded are reported before the first
/// failure is returned.
fn push(
    provider: &dyn SecretProvider,
    pushes: &[Push],
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<(), CliError> {
    let secrets: Vec<(String, String)> = pushes
        .iter()
        .map(|it| (it.path.clone(), it.value.clone()))
        .collect();
    let mut first_failure = None;
    for (push, written) in pushes.iter().zip(provider.set_secrets(&secrets)) {
        let Err(error) = written else {
            report(PushEnvEvent::Pushed {
                variables: &push.variables,
                value: mask_secret_value(&push.value),
                path: mask_secret_path(&push.path),
            });
            continue;
        };
        first_failure.get_or_insert_with(|| write_failure(&push.path, error));
    }
    first_failure.map_or(Ok(()), Err)
}

pub(crate) fn write_failure(path: &str, error: ProviderError) -> CliError {
    match error {
        ProviderError::CredentialsExpired => CliError::ExpiredCredentials,
        ProviderError::Failed(reason) => {
            CliError::SecretOperation(format!("{}: {reason}", mask_secret_path(path)))
        }
    }
}
