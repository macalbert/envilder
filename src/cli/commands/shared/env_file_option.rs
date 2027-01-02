use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::environment_variable_name::is_ecmascript_whitespace;

const DEFAULT_ENV_FILE: &str = ".env";

pub fn resolve_env_file(given: Option<&str>) -> Result<String, EnvilderError> {
    let Some(given) = given else {
        return Ok(DEFAULT_ENV_FILE.to_owned());
    };
    let trimmed = given.trim_matches(is_ecmascript_whitespace);
    if trimmed.is_empty() {
        return Err(EnvilderError::InvalidArgument(
            "Invalid --envfile value: path must not be empty.".to_owned(),
        ));
    }
    Ok(trimmed.to_owned())
}
