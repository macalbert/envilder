use envilder_core::domain::json_document::JsonValue;
use envilder_core::domain::map_file::{MapFileProblem, read_config, read_mappings};

use crate::domain::cli_error::CliError;
use crate::domain::javascript_object::as_javascript_object;
use crate::domain::ports::file_store::FileStore;

/// A variable of the map file and the secret path it points to.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Mapping {
    pub variable: String,
    pub path: String,
}

pub fn read_map_file_config(files: &dyn FileStore, path: &str) -> Result<JsonValue, CliError> {
    let document = read_document(files, path)?;
    read_config(&document).map_err(|problem| map_file_error(path, problem))
}

pub fn read_map_file_mappings(files: &dyn FileStore, path: &str) -> Result<Vec<Mapping>, CliError> {
    let document = read_document(files, path)?;
    let mappings = read_mappings(&document).map_err(|problem| map_file_error(path, problem))?;
    let JsonValue::Object(mappings) = mappings else {
        return Ok(Vec::new());
    };
    let entries = mappings
        .entries()
        .map(|(key, value)| (key.to_vec(), value.clone()));
    Ok(as_javascript_object(entries)
        .into_iter()
        .filter_map(|(variable, value)| {
            let JsonValue::Text(path) = value else {
                return None;
            };
            Some(Mapping {
                variable,
                path: String::from_utf16_lossy(&path),
            })
        })
        .collect())
}

fn read_document(files: &dyn FileStore, path: &str) -> Result<JsonValue, CliError> {
    let content = files
        .load(path)
        .map_err(|_| CliError::EnvironmentFile(format!("Failed to read map file: {path}")))?;
    JsonValue::parse(&content).ok_or_else(|| map_file_error(path, MapFileProblem::InvalidJson))
}

fn map_file_error(path: &str, problem: MapFileProblem) -> CliError {
    match problem {
        MapFileProblem::InvalidJson => {
            CliError::EnvironmentFile(format!("Invalid JSON in parameter map file: {path}"))
        }
        MapFileProblem::InvalidName(message) => CliError::InvalidArgument(message),
    }
}
