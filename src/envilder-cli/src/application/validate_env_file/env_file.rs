use envilder_core::domain::env_file::{EnvFileEntry, parse_env_file_entries};

use crate::domain::cli_error::CliError;
use crate::domain::ports::file_store::{FileError, FileStore};

/// The assignments of an env file that has to exist.
pub fn read_env_file_entries(
    files: &dyn FileStore,
    path: &str,
) -> Result<Vec<EnvFileEntry>, CliError> {
    let content = files.load(path).map_err(|error| {
        let message = match error {
            FileError::NotFound(_) => format!("Env file not found: {path}"),
            FileError::Other(_) => format!("Failed to read env file: {path}"),
        };
        CliError::EnvironmentFile(message)
    })?;
    let units: Vec<u16> = content.encode_utf16().collect();
    Ok(parse_env_file_entries(&units))
}
