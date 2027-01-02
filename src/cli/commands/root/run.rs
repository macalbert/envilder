use envilder_core::application::choose_provider::provider_settings::ProviderSettings;
use envilder_core::application::map_file::read_map_file::read_map_file_config;
use envilder_core::application::pull_secrets_to_env::pull_secrets_to_env_command_handler::pull_secrets_to_env;
use envilder_core::application::push_env_to_secrets::push_env_to_secrets_command_handler::push_env_to_secrets;
use envilder_core::application::push_single::push_single_command_handler::{
    PushSingleCommand, push_single,
};
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_path::{DEFAULT_MAP_FILE, resolve_map_file_path};
use envilder_core::domain::ports::file_store::FileStore;
use envilder_core::domain::ports::secret_provider::SecretProvider;

use super::hidden_value_prompt::{RequestedSecret, ask_hidden_value, can_ask_for_value};
use super::output::{self, report_configuration, warn_about_deprecated_ssm_path};
use crate::commands::shared::env_file_option::resolve_env_file;
use crate::commands::shared::identity_banner::identity_banner;
use crate::commands::shared::provider_options::{
    create_provider_warning_on_stderr, provider_overrides,
};
use crate::commands::shared::sso_login_recovery::{Attempt, SsoRecovery, with_sso_recovery};
use crate::commands::shared::stop::Stop;
use crate::host::Host;
use crate::parser::options::Options;
use crate::parser::parse::Invocation;
use crate::terminal::error_presenter::{FAILURE, present_error};
use crate::terminal::output::Output;

const INTERRUPTED: i32 = 130;

struct SingleSecret<'a> {
    key: &'a str,
    /// Left out when it is asked for.
    value: Option<&'a str>,
    secret_path: &'a str,
}

pub fn run(host: &Host, output: &mut Output, mut invocation: Invocation) -> i32 {
    if invocation.root.is_set("--ssm-path") {
        warn_about_deprecated_ssm_path(output);
        invocation.root.alias("--ssm-path", "--secret-path");
    }
    match dispatch(host, output, &invocation.root) {
        Ok(()) => 0,
        Err(Stop::Error(error)) => present_error(output, &error),
        Err(Stop::Reported) => FAILURE,
        Err(Stop::Interrupted) => INTERRUPTED,
    }
}

fn dispatch(host: &Host, output: &mut Output, options: &Options) -> Result<(), Stop> {
    let single = single_secret(host, options)?;
    let map_file = match &single {
        Some(_) => single_secret_map_file(host, options)?,
        None => Some(resolve_map_file(host, options.value("--map"))?),
    };
    let env_file = resolve_env_file(options.value("--envfile"))?;

    let existing = map_file
        .as_deref()
        .filter(|path| single.is_none() || host.files.exists(path));
    let file_config = existing
        .map(|path| read_map_file_config(host.files, path))
        .transpose()?;
    let settings = ProviderSettings::merge(file_config.as_ref(), &provider_overrides(options));
    let target = match (&single, &map_file) {
        (Some(_), Some(_)) => Some(settings.target()?),
        _ => None,
    };
    let mut provider = create_provider_warning_on_stderr(output, host.providers, &settings)?;

    if single.is_some() {
        let name = settings.target_provider()?;
        report_configuration(output, existing, &name, settings.vault_url().as_deref());
    }
    let profile = settings.profile();
    let action = match single {
        Some(single) => {
            let target = match target {
                Some(target) => target,
                None => settings.target()?,
            };
            let value = match single.value {
                Some(value) => value.to_owned(),
                None => ask_hidden_value(
                    host,
                    output,
                    &RequestedSecret {
                        key: single.key,
                        secret_path: single.secret_path,
                        map_file: map_file.as_deref(),
                    },
                )?,
            };
            Action::PushSingle(PushSingleCommand {
                key: single.key.to_owned(),
                value,
                secret_path: single.secret_path.to_owned(),
                map_file,
                target,
            })
        }
        None => env_file_action(options, map_file, env_file),
    };
    let recovery = SsoRecovery::on_standard_streams(host);
    with_sso_recovery(output, &recovery, |output, attempt| {
        if attempt == Attempt::Retry {
            provider = create_provider_warning_on_stderr(output, host.providers, &settings)?;
        }
        if let Some(banner) = identity_banner(output, provider.as_ref(), profile.as_deref()) {
            output.line(&banner);
        }
        perform(host, output, provider.as_ref(), &action)
    })
}

enum Action {
    PushSingle(PushSingleCommand),
    Push { map_file: String, env_file: String },
    Pull { map_file: String, env_file: String },
}

fn env_file_action(options: &Options, map_file: Option<String>, env_file: String) -> Action {
    let map_file = map_file.unwrap_or_else(|| DEFAULT_MAP_FILE.to_owned());
    if options.is_set("--push") {
        return Action::Push { map_file, env_file };
    }
    Action::Pull { map_file, env_file }
}

fn perform(
    host: &Host,
    output: &mut Output,
    provider: &dyn SecretProvider,
    action: &Action,
) -> Result<(), Stop> {
    match action {
        Action::PushSingle(command) => push_one(output, host.files, provider, command),
        Action::Push { map_file, env_file } => {
            push(output, host.files, provider, map_file, env_file)
        }
        Action::Pull { map_file, env_file } => {
            pull(output, host.files, provider, map_file, env_file)
        }
    }
}

fn pull(
    output: &mut Output,
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_file: &str,
    env_file: &str,
) -> Result<(), Stop> {
    let summary = pull_secrets_to_env(files, provider, map_file, env_file, &mut |event| {
        output::pull::report(output, event)
    })?;
    output::pull::report_written(output, &summary, env_file);
    Ok(())
}

fn push(
    output: &mut Output,
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_file: &str,
    env_file: &str,
) -> Result<(), Stop> {
    push_env_to_secrets(files, provider, map_file, env_file, &mut |event| {
        output::push::report(output, event, map_file, env_file)
    })
    .inspect_err(|error| output::push::report_failed(output, error))?;
    output::push::report_pushed(output, env_file);
    Ok(())
}

fn push_one(
    output: &mut Output,
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    command: &PushSingleCommand,
) -> Result<(), Stop> {
    output::push_single::report_started(output, command);
    let record = push_single(files, provider, command, &mut |message| {
        output.error_line(message)
    })
    .inspect_err(|error| output::push_single::report_failed(output, error))?;
    output::push_single::report_pushed(output, command, record);
    Ok(())
}

fn single_secret<'a>(
    host: &Host,
    options: &'a Options,
) -> Result<Option<SingleSecret<'a>>, EnvilderError> {
    let given = ["--key", "--value", "--secret-path"].map(|it| options.value(it));
    if given.iter().all(Option::is_none) {
        return Ok(None);
    }
    let asks_for_value = options.value("--value").is_none() && can_ask_for_value(host);
    match given.map(|it| it.filter(|text| !text.is_empty())) {
        [Some(key), value, Some(secret_path)] if value.is_some() || asks_for_value => {
            reject_windows_secret_path(secret_path)?;
            Ok(Some(SingleSecret {
                key,
                value,
                secret_path,
            }))
        }
        _ => Err(EnvilderError::InvalidArgument(
            "Single-secret push requires non-empty --key, --value, and --secret-path.".to_owned(),
        )),
    }
}

/// Git Bash rewrites `/app/key` as `C:/Program Files/Git/app/key`.
fn reject_windows_secret_path(secret_path: &str) -> Result<(), EnvilderError> {
    let [drive, b':', b'/', ..] = secret_path.as_bytes() else {
        return Ok(());
    };
    if !drive.is_ascii_alphabetic() {
        return Ok(());
    }
    Err(EnvilderError::InvalidArgument(
        "Invalid --secret-path value: it is a Windows path. Nothing was pushed. \
         Git Bash turns a value that starts with / into a Windows path. \
         Run the command in PowerShell, or run \"export MSYS_NO_PATHCONV=1\" first."
            .to_owned(),
    ))
}

fn resolve_map_file(host: &Host, given: Option<&str>) -> Result<String, EnvilderError> {
    resolve_map_file_path(given, |path| host.files.exists(path))
}

fn single_secret_map_file(host: &Host, options: &Options) -> Result<Option<String>, EnvilderError> {
    if options.is_set("--no-map-update") {
        return Ok(None);
    }
    let Some(given) = options.value("--map") else {
        return Ok(Some(DEFAULT_MAP_FILE.to_owned()));
    };
    resolve_map_file(host, Some(given)).map(Some)
}
