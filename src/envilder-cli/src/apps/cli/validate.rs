mod json_report;
mod report;
mod text_report;

use std::path::Path;

use envilder_core::domain::env_file_comparison::{
    EnvFileKeyComparison, EnvValueStatus, summarize_env_file_failures, summarize_value_failures,
};
use envilder_core::domain::map_file_validator::ProviderOverrides;
use envilder_core::domain::secret_existence::{SecretExistenceStatus, summarize_failures};
use envilder_core::domain::validation_report::{CheckedMapFile, RemoteKeyCheck};

use self::json_report::JsonReport;
use self::report::ValidationReport;
use self::text_report::TextReport;
use super::command_line::parser::{Invocation, Options};
use super::error_presenter::{FAILURE, present_error};
use super::identity_banner::identity_banner;
use super::output::Output;
use super::provider_setup::{Configuration, Stop, create_provider};
use super::recovery::sso_login_recovery::{Attempt, SsoRecovery, with_sso_recovery};
use super::root::resolve_env_file;
use super::run::Host;
use crate::application::map_file::read_map_file::{read_map_file_config, read_map_file_mappings};
use crate::application::validate_env_file::compare_env_file_values::{
    ValueCheck, compare_env_file_values,
};
use crate::application::validate_env_file::validate_env_file_keys::validate_env_file_keys;
use crate::application::validate_map_file::validate_map_file_command::ValidateMapFileCommand;
use crate::application::validate_map_file::validate_map_file_command_handler::ValidateMapFileCommandHandler;
use crate::application::validate_remote_keys::validate_remote_keys_command_handler::validate_remote_keys;
use crate::domain::cli_error::CliError;
use crate::domain::map_file_path::resolve_map_file_path;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_source::describe_secret_source;
use crate::domain::utf16::{text, units};

const ROOT_OPTIONS: [&str; 10] = [
    "--map",
    "--profile",
    "--provider",
    "--vault-url",
    "--envfile",
    "--push",
    "--key",
    "--value",
    "--secret-path",
    "--ssm-path",
];

/// Why a validation run did not succeed.
enum Outcome {
    /// A check failed, and what failed has been reported.
    Failed,
    Stopped(Stop),
}

impl From<Stop> for Outcome {
    fn from(stop: Stop) -> Self {
        Self::Stopped(stop)
    }
}

impl From<CliError> for Outcome {
    fn from(error: CliError) -> Self {
        Self::Stopped(error.into())
    }
}

struct EnvFileCheck {
    path: String,
    comparison: EnvFileKeyComparison,
    failures: String,
}

pub fn run(host: &Host, output: &mut Output, invocation: &Invocation) -> u8 {
    if let Some(problem) = find_usage_error(invocation) {
        let message = output.palette.red(&format!("error: {problem}"));
        output.error_line(&message);
        return FAILURE;
    }
    let options = &invocation.options;
    let offline = options.is_set("--offline");
    if options.value("--format") != Some("json") {
        let outcome = validate(host, output, options, &mut TextReport);
        return finish(output, outcome);
    }
    let mut report = JsonReport::new(offline);
    let outcome = validate(host, output, options, &mut report);
    let error = match &outcome {
        Err(Outcome::Stopped(Stop::Error(error))) => Some(error.message()),
        Err(Outcome::Stopped(Stop::Unavailable(unavailable))) => Some(unavailable.message()),
        Err(Outcome::Stopped(Stop::Reported)) => {
            Some("Validation stopped before every check finished.")
        }
        Ok(()) | Err(Outcome::Failed) => None,
    };
    report.print(output, error);
    finish(output, outcome)
}

fn finish(output: &mut Output, outcome: Result<(), Outcome>) -> u8 {
    match outcome {
        Ok(()) => 0,
        Err(Outcome::Failed | Outcome::Stopped(Stop::Reported)) => FAILURE,
        Err(Outcome::Stopped(Stop::Error(error))) => present_error(output, &error),
        Err(Outcome::Stopped(Stop::Unavailable(unavailable))) => unavailable.report(output),
    }
}

fn find_usage_error(invocation: &Invocation) -> Option<String> {
    let misplaced: Vec<&str> = ROOT_OPTIONS
        .into_iter()
        .filter(|it| invocation.root.is_set(it))
        .collect();
    if !misplaced.is_empty() {
        return Some(format!(
            "Put envilder options after \"validate\" (found {}).",
            misplaced.join(", ")
        ));
    }
    let format = invocation.options.value("--format")?;
    if format == "text" || format == "json" {
        return None;
    }
    Some("--format must be text or json.".to_owned())
}

/// The local checks run first, so an invalid map file never reaches the
/// provider.
fn validate(
    host: &Host,
    output: &mut Output,
    options: &Options,
    report: &mut dyn ValidationReport,
) -> Result<(), Outcome> {
    let checked = check_map_file(host, options)?;
    report.map_file_checked(output, &checked);
    if !checked.violations.is_empty() {
        return Err(Outcome::Failed);
    }
    let env_file = check_env_file_keys(host, options, &text(&checked.path))?;
    if let Some(env_file) = &env_file {
        report.env_file_checked(output, &env_file.path, &env_file.comparison);
    }
    let env_failures = env_file
        .as_ref()
        .map_or_else(String::new, |it| it.failures.clone());
    if options.is_set("--offline") {
        report.remote_skipped(output);
        return conclude(output, report, &[env_failures]);
    }
    check_remote(
        host,
        output,
        options,
        report,
        &text(&checked.path),
        env_file.as_ref(),
    )
    .and_then(|remote| {
        let [keys, values] = remote;
        conclude(output, report, &[keys, env_failures, values])
    })
}

/// What fails in the provider: the missing secrets and the differing values.
fn check_remote(
    host: &Host,
    output: &mut Output,
    options: &Options,
    report: &mut dyn ValidationReport,
    map_path: &str,
    env_file: Option<&EnvFileCheck>,
) -> Result<[String; 2], Outcome> {
    let file_config = read_map_file_config(host.files, map_path)?;
    let configuration = Configuration::merge(Some(&file_config), options);
    let mut provider = create_provider(output, host.providers, &configuration)?;
    let mappings = read_map_file_mappings(host.files, map_path)?;
    let profile = configuration.profile();
    let banner = identity_banner(output, provider.as_ref(), profile.as_deref());
    report.log(output, &banner);
    let recovery = if options.value("--format") == Some("json") {
        SsoRecovery::keeping_stdout(host)
    } else {
        SsoRecovery::on_standard_streams(host)
    };
    let checks = with_sso_recovery(output, &recovery, |_, attempt| {
        if attempt == Attempt::Retry {
            provider = host.providers.create(profile.as_deref());
        }
        Ok(validate_remote_keys(provider.as_ref(), mappings.clone())?)
    })?;

    let provider_name = configuration.target_provider()?;
    let source = describe_secret_source(
        &provider_name,
        profile.as_deref(),
        configuration.vault_url().as_deref(),
    );
    report.keys_checked(output, &checks, &provider_name, &source);
    let values = match env_file {
        Some(env_file) => {
            let variables = comparable_variables(&checks, env_file);
            let values = with_sso_recovery(output, &recovery, |_, attempt| {
                if attempt == Attempt::Retry {
                    provider = host.providers.create(profile.as_deref());
                }
                compare_values(host, provider.as_ref(), map_path, env_file, &variables)
            })?;
            summarize_values(output, report, values, &source)
        }
        None => String::new(),
    };
    let statuses: Vec<SecretExistenceStatus> = checks.iter().map(|it| it.status).collect();
    Ok([summarize_failures(&statuses), values])
}

/// Only the variables whose secret exists and that the env file assigns.
fn comparable_variables(checks: &[RemoteKeyCheck], env_file: &EnvFileCheck) -> Vec<String> {
    checks
        .iter()
        .filter(|check| check.status == SecretExistenceStatus::Exists)
        .map(|check| text(&check.variable))
        .filter(|variable| env_file.comparison.present.contains(variable))
        .collect()
}

fn compare_values(
    host: &Host,
    provider: &dyn SecretProvider,
    map_path: &str,
    env_file: &EnvFileCheck,
    variables: &[String],
) -> Result<Vec<ValueCheck>, Stop> {
    if variables.is_empty() {
        return Ok(Vec::new());
    }
    let values =
        compare_env_file_values(host.files, provider, map_path, &env_file.path, variables)?;
    Ok(values)
}

fn summarize_values(
    output: &mut Output,
    report: &mut dyn ValidationReport,
    values: Vec<ValueCheck>,
    source: &str,
) -> String {
    if values.is_empty() {
        return String::new();
    }
    report.values_compared(output, &values, source);
    let statuses: Vec<EnvValueStatus> = values.iter().map(|it| it.comparison.status).collect();
    summarize_value_failures(&statuses)
}

fn conclude(
    output: &mut Output,
    report: &mut dyn ValidationReport,
    summaries: &[String],
) -> Result<(), Outcome> {
    let failures: Vec<&str> = summaries
        .iter()
        .map(String::as_str)
        .filter(|it| !it.is_empty())
        .collect();
    if failures.is_empty() {
        return Ok(());
    }
    report.failed(output, &failures.join(", "));
    Err(Outcome::Failed)
}

fn check_map_file(host: &Host, options: &Options) -> Result<CheckedMapFile, CliError> {
    let path = resolve_map_file_path(options.value("--map"), |it| host.files.exists(it))?;
    let owned = |name| options.value(name).map(str::to_owned);
    let violations =
        ValidateMapFileCommandHandler::new(host.files).handle(ValidateMapFileCommand {
            map_path: path.clone(),
            overrides: ProviderOverrides {
                provider: owned("--provider"),
                profile: owned("--profile"),
                vault_url: owned("--vault-url"),
            },
        })?;
    Ok(CheckedMapFile {
        path: units(&path),
        violations,
    })
}

fn check_env_file_keys(
    host: &Host,
    options: &Options,
    map_path: &str,
) -> Result<Option<EnvFileCheck>, CliError> {
    let Some(given) = options.value("--envfile") else {
        return Ok(None);
    };
    let path = resolve_env_file(Some(given))?;
    let comparison = validate_env_file_keys(host.files, map_path, &path)?;
    let failures = summarize_env_file_failures(
        comparison.missing.len(),
        comparison.duplicates.len(),
        &file_name(&path),
    );
    Ok(Some(EnvFileCheck {
        path,
        comparison,
        failures,
    }))
}

fn file_name(path: &str) -> String {
    Path::new(path)
        .file_name()
        .map_or_else(|| path.to_owned(), |it| it.to_string_lossy().into_owned())
}
