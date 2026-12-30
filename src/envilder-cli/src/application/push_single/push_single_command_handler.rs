use envilder_core::domain::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name,
};
use envilder_core::domain::map_file_target::MapFileTarget;
use envilder_core::domain::map_file_update::{
    MapFileUpdate, MapFileUpdateDecision, decide_map_file_update,
};

use crate::application::push_env_to_secrets::push_env_to_secrets_command_handler::write_failure;
use crate::domain::cli_error::CliError;
use crate::domain::ports::file_store::{FileError, FileStore};
use crate::domain::ports::secret_provider::SecretProvider;

pub struct PushSingleCommand {
    pub key: String,
    pub value: String,
    pub secret_path: String,
    pub map_file: Option<String>,
    pub target: MapFileTarget,
}

/// What the push did to the map file.
#[derive(Debug, PartialEq)]
pub enum MapFileRecord {
    NotRequested,
    Created,
    Added,
    Unchanged,
    TargetMismatch(MapFileTarget),
}

/// A write to the map file, and what it held before so it can be undone.
struct MapFileChange<'a> {
    map_file: &'a str,
    content: String,
    original: Option<String>,
}

/// The mapping is recorded before the push and restored if the push fails, so
/// the map file never claims a secret that was not pushed.
pub fn push_single(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    command: &PushSingleCommand,
    on_restore_failure: &mut dyn FnMut(&str),
) -> Result<MapFileRecord, CliError> {
    if !is_valid_environment_variable_name(&command.key) {
        return Err(CliError::InvalidArgument(
            invalid_environment_variable_name_message(&command.key),
        ));
    }
    let (record, change) = plan(files, command)?;
    let mut roll_back = || {
        let Some(change) = &change else {
            return;
        };
        if restore(files, change).is_err() {
            on_restore_failure(&format!(
                "Could not restore {}. Remove {} from it manually.",
                change.map_file, command.key
            ));
        }
    };
    if let Some(change) = &change
        && let Err(error) = write(files, change.map_file, &change.content)
    {
        roll_back();
        return Err(error);
    }
    let secrets = [(command.secret_path.clone(), command.value.clone())];
    if let Some(Err(error)) = provider.set_secrets(&secrets).into_iter().next() {
        roll_back();
        return Err(write_failure(&command.secret_path, error));
    }
    Ok(record)
}

fn plan<'a>(
    files: &dyn FileStore,
    command: &'a PushSingleCommand,
) -> Result<(MapFileRecord, Option<MapFileChange<'a>>), CliError> {
    let Some(map_file) = command.map_file.as_deref() else {
        return Ok((MapFileRecord::NotRequested, None));
    };
    let original = match files.load(map_file) {
        Ok(content) => Some(content),
        Err(FileError::NotFound(_)) => None,
        Err(FileError::Other(_)) => {
            return Err(CliError::EnvironmentFile(format!(
                "Failed to read map file: {map_file}"
            )));
        }
    };
    let update = MapFileUpdate {
        key: command.key.clone(),
        secret_path: command.secret_path.clone(),
        target: command.target.clone(),
        map_file: map_file.to_owned(),
    };
    let decision = decide_map_file_update(original.as_deref(), &update);
    let change = |content| {
        Some(MapFileChange {
            map_file,
            content,
            original: original.clone(),
        })
    };
    match decision {
        MapFileUpdateDecision::Create(content) => Ok((MapFileRecord::Created, change(content))),
        MapFileUpdateDecision::Append(content) => Ok((MapFileRecord::Added, change(content))),
        MapFileUpdateDecision::Unchanged => Ok((MapFileRecord::Unchanged, None)),
        MapFileUpdateDecision::TargetMismatch(target) => {
            Ok((MapFileRecord::TargetMismatch(target), None))
        }
        MapFileUpdateDecision::Conflict => Err(CliError::InvalidArgument(format!(
            "{} is already mapped to a different secret path in {map_file}. Nothing was pushed. \
             Update the mapping manually, or use --no-map-update to push without recording it.",
            command.key
        ))),
        MapFileUpdateDecision::InvalidJson => Err(CliError::EnvironmentFile(format!(
            "Invalid JSON in parameter map file: {map_file}"
        ))),
        MapFileUpdateDecision::InvalidConfig(message) => Err(CliError::InvalidArgument(message)),
    }
}

fn write(files: &dyn FileStore, map_file: &str, content: &str) -> Result<(), CliError> {
    files.save(map_file, content).map_err(|error| {
        let message = match error {
            FileError::NotFound(_) => {
                format!("Cannot write map file {map_file}: its directory does not exist")
            }
            FileError::Other(reason) => format!("Failed to write map file {map_file}: {reason}"),
        };
        CliError::EnvironmentFile(message)
    })
}

fn restore(files: &dyn FileStore, change: &MapFileChange) -> Result<(), CliError> {
    if let Some(original) = &change.original {
        return write(files, change.map_file, original);
    }
    match files.remove(change.map_file) {
        Ok(()) | Err(FileError::NotFound(_)) => Ok(()),
        Err(FileError::Other(reason)) => Err(CliError::EnvironmentFile(reason)),
    }
}
