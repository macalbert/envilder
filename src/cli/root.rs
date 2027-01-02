use envilder_core::domain::environment_variable_name::is_ecmascript_whitespace;
use envilder_core::domain::map_file_target::resolve_map_file_target;

use super::command_line::parser::{Invocation, Options};
use super::error_presenter::{FAILURE, present_error};
use super::identity_banner::identity_banner;
use super::output::Output;
use super::prompt::hidden_value_prompt::{RequestedSecret, ask_hidden_value, can_ask_for_value};
use super::provider_setup::{Configuration, Stop, create_provider};
use super::recovery::sso_login_recovery::{Attempt, SsoRecovery, with_sso_recovery};
use super::run::Host;
use super::{pull, push, push_single};
use crate::application::map_file::read_map_file::read_map_file_config;
use crate::application::push_single::push_single_command_handler::PushSingleCommand;
use crate::domain::cli_error::CliError;
use crate::domain::map_file_path::{DEFAULT_MAP_FILE, resolve_map_file_path};
use crate::domain::ports::secret_provider::SecretProvider;

const INTERRUPTED: u8 = 130;
const DEFAULT_ENV_FILE: &str = ".env";

struct SingleSecret<'a> {
    key: &'a str,
    /// Left out when it is asked for.
    value: Option<&'a str>,
    secret_path: &'a str,
}

pub fn run(host: &Host, output: &mut Output, mut invocation: Invocation) -> u8 {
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
    let configuration = Configuration::merge(file_config.as_ref(), options);
    let target = match (&single, &map_file) {
        (Some(_), Some(_)) => Some(target_of(&configuration)?),
        _ => None,
    };
    let mut provider = create_provider(output, host.providers, &configuration)?;

    if single.is_some() {
        let name = configuration.target_provider()?;
        let source = existing.map_or_else(
            || "configuration".to_owned(),
            |path| format!("configuration from {path}"),
        );
        let vault = vault_note(&name, configuration.vault_url().as_deref());
        output.line(&format!("Using {source}: provider={name}{vault}"));
    }
    let profile = configuration.profile();
    let action = match single {
        Some(single) => {
            let target = match target {
                Some(target) => target,
                None => target_of(&configuration)?,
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
            provider = create_provider(output, host.providers, &configuration)?;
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
        Action::PushSingle(command) => push_single::run(output, host.files, provider, command),
        Action::Push { map_file, env_file } => {
            push::run(output, host.files, provider, map_file, env_file)
        }
        Action::Pull { map_file, env_file } => {
            pull::run(output, host.files, provider, map_file, env_file)
        }
    }
}

/// The origin only: a vault URL may carry credentials.
fn vault_note(provider: &str, vault_url: Option<&str>) -> String {
    vault_url
        .filter(|_| provider == "azure")
        .and_then(|it| url::Url::parse(it).ok())
        .map_or_else(String::new, |it| {
            format!(", vault={}", it.origin().ascii_serialization())
        })
}

fn target_of(
    configuration: &Configuration,
) -> Result<envilder_core::domain::map_file_target::MapFileTarget, CliError> {
    resolve_map_file_target(configuration.value()).map_err(CliError::InvalidArgument)
}

fn single_secret<'a>(
    host: &Host,
    options: &'a Options,
) -> Result<Option<SingleSecret<'a>>, CliError> {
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
        _ => Err(CliError::InvalidArgument(
            "Single-secret push requires non-empty --key, --value, and --secret-path.".to_owned(),
        )),
    }
}

/// Git Bash rewrites `/app/key` as `C:/Program Files/Git/app/key`.
fn reject_windows_secret_path(secret_path: &str) -> Result<(), CliError> {
    let [drive, b':', b'/', ..] = secret_path.as_bytes() else {
        return Ok(());
    };
    if !drive.is_ascii_alphabetic() {
        return Ok(());
    }
    Err(CliError::InvalidArgument(
        "Invalid --secret-path value: it is a Windows path. Nothing was pushed. \
         Git Bash turns a value that starts with / into a Windows path. \
         Run the command in PowerShell, or run \"export MSYS_NO_PATHCONV=1\" first."
            .to_owned(),
    ))
}

fn resolve_map_file(host: &Host, given: Option<&str>) -> Result<String, CliError> {
    resolve_map_file_path(given, |path| host.files.exists(path))
}

fn single_secret_map_file(host: &Host, options: &Options) -> Result<Option<String>, CliError> {
    if options.is_set("--no-map-update") {
        return Ok(None);
    }
    let Some(given) = options.value("--map") else {
        return Ok(Some(DEFAULT_MAP_FILE.to_owned()));
    };
    resolve_map_file(host, Some(given)).map(Some)
}

pub fn resolve_env_file(given: Option<&str>) -> Result<String, CliError> {
    let Some(given) = given else {
        return Ok(DEFAULT_ENV_FILE.to_owned());
    };
    let trimmed = given.trim_matches(is_ecmascript_whitespace);
    if trimmed.is_empty() {
        return Err(CliError::InvalidArgument(
            "Invalid --envfile value: path must not be empty.".to_owned(),
        ));
    }
    Ok(trimmed.to_owned())
}

fn warn_about_deprecated_ssm_path(output: &mut Output) {
    let warning = output.palette.yellow(
        "\u{26a0}\u{fe0f}  --ssm-path is deprecated and will be removed in a future release. Use --secret-path instead.",
    );
    output.error_line(&warning);
}
