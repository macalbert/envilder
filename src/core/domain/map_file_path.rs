use super::envilder_error::EnvilderError;
use crate::domain::environment_variable_name::is_ecmascript_whitespace;

pub const DEFAULT_MAP_FILE: &str = "envilder.json";

pub fn resolve_map_file_path(
    given: Option<&str>,
    exists: impl Fn(&str) -> bool,
) -> Result<String, EnvilderError> {
    let Some(given) = given else {
        return default_map_file_path(exists);
    };
    let trimmed = given.trim_matches(is_ecmascript_whitespace);
    if trimmed.is_empty() {
        return Err(EnvilderError::InvalidArgument(
            "Invalid --map value: path must not be empty.".to_owned(),
        ));
    }
    Ok(trimmed.to_owned())
}

fn default_map_file_path(exists: impl Fn(&str) -> bool) -> Result<String, EnvilderError> {
    if exists(DEFAULT_MAP_FILE) {
        return Ok(DEFAULT_MAP_FILE.to_owned());
    }
    Err(EnvilderError::InvalidArgument(format!(
        "No map file found. Provide --map or create {DEFAULT_MAP_FILE} in the current directory."
    )))
}
