use envilder_core::application::push_env_to_secrets::push_env_to_secrets_command_handler::PushEnvEvent;
use envilder_core::domain::envilder_error::EnvilderError;

use crate::terminal::output::Output;

pub fn report(output: &mut Output, event: PushEnvEvent, map_file: &str, env_file: &str) {
    let line = match event {
        PushEnvEvent::Started => {
            format!("Starting push operation from '{env_file}' using map '{map_file}'")
        }
        PushEnvEvent::LoadingMapFile => format!("Loading parameter map from '{map_file}'"),
        PushEnvEvent::LoadingEnvFile => format!("Loading environment variables from '{env_file}'"),
        PushEnvEvent::Loaded {
            mappings,
            variables,
        } => format!(
            "Found {mappings} parameter mappings in map file\n\
             Found {variables} environment variables in env file"
        ),
        PushEnvEvent::Warning(warning) => {
            output.error_line(warning);
            return;
        }
        PushEnvEvent::Validated { variables, secrets } => format!(
            "Validated {variables} environment variables mapping to {secrets} unique secrets"
        ),
        PushEnvEvent::Processing { secrets } => format!("Processing {secrets} unique secrets"),
        PushEnvEvent::Pushed {
            variables,
            value,
            path,
        } => format!(
            "Pushed {}={value} to secret store at path {path}",
            variables.join(", ")
        ),
    };
    output.line(&line);
}

pub fn report_failed(output: &mut Output, error: &EnvilderError) {
    output.error_line(&format!(
        "Failed to push environment file: {}",
        error.message()
    ));
}

pub fn report_pushed(output: &mut Output, env_file: &str) {
    output.line(&format!(
        "Successfully pushed environment variables from '{env_file}' to secret store."
    ));
}
