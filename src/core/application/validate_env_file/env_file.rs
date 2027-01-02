use crate::domain::env_file::{EnvFileEntry, parse_env_file_entries};

use crate::domain::envilder_error::EnvilderError;
use crate::domain::ports::file_store::{FileError, FileStore};

pub fn read_env_file_entries(
    files: &dyn FileStore,
    path: &str,
) -> Result<Vec<EnvFileEntry>, EnvilderError> {
    let content = files.load(path).map_err(|error| {
        let message = match error {
            FileError::NotFound(_) => format!("Env file not found: {path}"),
            FileError::Other(_) => format!("Failed to read env file: {path}"),
        };
        EnvilderError::EnvironmentFile(message)
    })?;
    let units: Vec<u16> = content.encode_utf16().collect();
    Ok(parse_env_file_entries(&units))
}
