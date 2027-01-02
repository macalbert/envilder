use std::collections::HashMap;

use crate::domain::env_file::parse_env_file_entries;
use crate::domain::secret_push::{PushCandidate, SecretPush, plan_secret_push};

use crate::application::map_file::read_map_file::{Mapping, read_map_file_mappings};
use crate::domain::envilder_error::EnvilderError;
use crate::domain::masked::{masked_path, masked_value};
use crate::domain::ports::file_store::{FileError, FileStore};
use crate::domain::ports::secret_provider::{ProviderError, SecretProvider};
use crate::domain::utf16::{text, units};

pub enum PushEnvEvent<'a> {
    Started,
    LoadingMapFile,
    LoadingEnvFile,
    Loaded {
        mappings: usize,
        variables: usize,
    },
    Warning(&'a str),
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

pub fn push_env_to_secrets(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file_path: &str,
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<(), EnvilderError> {
    report(PushEnvEvent::Started);
    report(PushEnvEvent::LoadingMapFile);
    let mappings = read_map_file_mappings(files, map_path)?;
    report(PushEnvEvent::LoadingEnvFile);
    let variables = read_variables(files, env_file_path)?;
    report(PushEnvEvent::Loaded {
        mappings: mappings.len(),
        variables: variables.len(),
    });
    let pushes = plan(&mappings, &variables, report)?;
    report(PushEnvEvent::Validated {
        variables: mappings.len(),
        secrets: pushes.len(),
    });
    report(PushEnvEvent::Processing {
        secrets: pushes.len(),
    });
    push(provider, &pushes, report)
}

fn read_variables(
    files: &dyn FileStore,
    path: &str,
) -> Result<HashMap<String, String>, EnvilderError> {
    let content = match files.load(path) {
        Ok(content) => content,
        Err(FileError::NotFound(_)) => return Ok(HashMap::new()),
        Err(FileError::Other(reason)) => return Err(EnvilderError::EnvironmentFile(reason)),
    };
    let units: Vec<u16> = content.encode_utf16().collect();
    Ok(parse_env_file_entries(&units)
        .into_iter()
        .filter(|entry| entry.key != "__proto__")
        .map(|entry| (entry.key, String::from_utf16_lossy(&entry.value)))
        .collect())
}

fn plan(
    mappings: &[Mapping],
    variables: &HashMap<String, String>,
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<Vec<SecretPush>, EnvilderError> {
    let candidates: Vec<PushCandidate> = mappings
        .iter()
        .map(|mapping| PushCandidate {
            variable: units(&mapping.variable),
            path: units(&mapping.path),
            value: variables.get(&mapping.variable).map(|it| units(it)),
        })
        .collect();
    let plan = plan_secret_push(&candidates);
    for warning in &plan.warnings {
        report(PushEnvEvent::Warning(&text(warning)));
    }
    plan.secrets
        .map_err(|conflict| EnvilderError::InvalidArgument(text(&conflict)))
}

fn push(
    provider: &dyn SecretProvider,
    pushes: &[SecretPush],
    report: &mut dyn FnMut(PushEnvEvent),
) -> Result<(), EnvilderError> {
    let secrets: Vec<(String, String)> = pushes
        .iter()
        .map(|it| (text(&it.path), text(&it.value)))
        .collect();
    let mut first_failure = None;
    for (push, written) in pushes.iter().zip(provider.set_secrets(&secrets)) {
        let path = text(&push.path);
        let Err(error) = written else {
            let variables: Vec<String> = push.variables.iter().map(|it| text(it)).collect();
            report(PushEnvEvent::Pushed {
                variables: &variables,
                value: masked_value(&text(&push.value)),
                path: masked_path(&path),
            });
            continue;
        };
        first_failure.get_or_insert_with(|| write_failure(&path, error));
    }
    first_failure.map_or(Ok(()), Err)
}

pub(crate) fn write_failure(path: &str, error: ProviderError) -> EnvilderError {
    match error {
        ProviderError::CredentialsExpired => EnvilderError::ExpiredCredentials,
        ProviderError::SsoSessionExpired { profile } => EnvilderError::sso_session_expired(profile),
        ProviderError::Reported(message) => EnvilderError::SecretOperation(message),
        ProviderError::Failed(reason) => {
            EnvilderError::SecretOperation(format!("{}: {reason}", masked_path(path)))
        }
    }
}
