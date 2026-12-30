use super::output::Output;
use super::provider_setup::Stop;
use crate::application::push_env_to_secrets::push_env_to_secrets_command_handler::{
    PushEnvEvent, push_env_to_secrets,
};
use crate::domain::ports::file_store::FileStore;
use crate::domain::ports::secret_provider::SecretProvider;

pub fn run(
    output: &mut Output,
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_file: &str,
    env_file: &str,
) -> Result<(), Stop> {
    let pushed = push_env_to_secrets(files, provider, map_file, env_file, &mut |event| {
        report(output, event, map_file, env_file)
    });
    if let Err(error) = pushed {
        output.error_line(&format!(
            "Failed to push environment file: {}",
            error.message()
        ));
        return Err(error.into());
    }
    output.line(&format!(
        "Successfully pushed environment variables from '{env_file}' to secret store."
    ));
    Ok(())
}

fn report(output: &mut Output, event: PushEnvEvent, map_file: &str, env_file: &str) {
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
        PushEnvEvent::MissingVariable(variable) => {
            output.error_line(&format!(
                "Warning: Environment variable {variable} not found in environment file"
            ));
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
