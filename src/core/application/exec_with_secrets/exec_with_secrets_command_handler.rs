use crate::domain::child_environment::{
    Platform, find_case_collision_problem, find_overridden_variables,
};
use crate::domain::exec_exit_code::exit_code_for_child;
use crate::domain::secret_resolution::{describe_unresolved_secret, find_unsettable_value_problem};

use super::command_line_formatter::format_program;
use crate::application::map_file::read_map_file::read_map_file_mappings;
use crate::application::secrets::fetch_secrets::fetch_secrets;
use crate::domain::envilder_error::EnvilderError;
use crate::domain::ports::file_store::FileStore;
use crate::domain::ports::process_runner::{ProcessError, ProcessRequest, ProcessRunner};
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_outcome::{FetchFailure, SecretOutcome};
use crate::domain::utf16::{text, units};

pub struct ExecCommand<'a> {
    pub program: &'a str,
    pub arguments: &'a [String],
    pub source: &'a str,
}

pub enum ExecEvent<'a> {
    Mask(&'a str),
    Warning(&'a str),
    Summary(&'a str),
    ResolvedBeforeFailing(&'a [SecretOutcome]),
}

pub fn resolve_required_secrets(
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_path: &str,
    platform: Platform,
    report: &mut dyn FnMut(ExecEvent) -> Result<(), EnvilderError>,
) -> Result<Vec<(String, String)>, EnvilderError> {
    let mappings = read_map_file_mappings(files, map_path)?;
    if mappings.is_empty() {
        report(ExecEvent::Warning("Map file declares no variables."))?;
    }
    let names: Vec<&str> = mappings.iter().map(|it| it.variable.as_str()).collect();
    if let Some(problem) = find_case_collision_problem(&names, platform) {
        return Err(EnvilderError::InvalidArgument(problem));
    }

    let (resolved, unresolved): (Vec<_>, Vec<_>) = fetch_secrets(provider, &mappings)?
        .into_iter()
        .partition(|it| matches!(it, SecretOutcome::Resolved { .. }));
    for outcome in &resolved {
        if let SecretOutcome::Resolved { value, .. } = outcome {
            report(ExecEvent::Mask(value))?;
        }
    }
    if !unresolved.is_empty() {
        report(ExecEvent::ResolvedBeforeFailing(&resolved))?;
        let failures = unresolved.into_iter().filter_map(failure_of).collect();
        return Err(EnvilderError::SecretsFetch(failures));
    }

    let secrets: Vec<(String, String)> = resolved
        .into_iter()
        .filter_map(|outcome| match outcome {
            SecretOutcome::Resolved { variable, value } => Some((variable, value)),
            _ => None,
        })
        .collect();
    let pairs = secrets
        .iter()
        .map(|(variable, value)| (variable.as_str(), value.as_str()));
    if let Some(problem) = find_unsettable_value_problem(pairs) {
        return Err(EnvilderError::InvalidArgument(problem));
    }
    Ok(secrets)
}

fn failure_of(outcome: SecretOutcome) -> Option<FetchFailure> {
    match outcome {
        SecretOutcome::Resolved { .. } => None,
        SecretOutcome::Failed(failure) => Some(failure),
        SecretOutcome::Unresolved {
            variable,
            path,
            reason,
        } => {
            let description = describe_unresolved_secret(&units(&path), reason);
            Some(FetchFailure {
                variable,
                masked_path: text(&description.masked_path),
                reason: description.failure_reason.to_owned(),
            })
        }
    }
}

pub fn run_with_secrets(
    processes: &dyn ProcessRunner,
    command: &ExecCommand,
    secrets: &[(String, String)],
    platform: Platform,
    report: &mut dyn FnMut(ExecEvent) -> Result<(), EnvilderError>,
) -> Result<i64, EnvilderError> {
    let names: Vec<&str> = secrets.iter().map(|(name, _)| name.as_str()).collect();
    let overridden = find_overridden_variables(&processes.inherited_names(), &names, platform);
    if !overridden.is_empty() {
        let listed = overridden.join(", ");
        report(ExecEvent::Warning(&format!(
            "Overriding inherited variables: {listed}"
        )))?;
    }
    report(ExecEvent::Summary(&summary(secrets.len(), command)))?;
    processes
        .run(&ProcessRequest {
            program: command.program,
            arguments: command.arguments,
            removed: &overridden,
            added: secrets,
        })
        .map(exit_code_for_child)
        .map_err(|error| start_failure(error, command.program))
}

fn summary(count: usize, command: &ExecCommand) -> String {
    let noun = if count == 1 { "secret" } else { "secrets" };
    let source = command.source;
    let command_line = format_program(command.program, command.arguments);
    format!("envilder: {count} {noun} resolved ({source}) \u{2192} {command_line}")
}

/// Messages name the command only, never its arguments.
fn start_failure(error: ProcessError, program: &str) -> EnvilderError {
    match error {
        ProcessError::NotFound => {
            EnvilderError::CommandNotFound(format!("Command not found: {program}"))
        }
        ProcessError::NotExecutable(None) => {
            EnvilderError::CommandNotExecutable(format!("Permission denied: {program}"))
        }
        ProcessError::NotExecutable(Some(reason)) => {
            EnvilderError::CommandNotExecutable(format!("Cannot execute {program}: {reason}"))
        }
        ProcessError::Start(reason) => {
            EnvilderError::ProcessStart(format!("Cannot start {program}: {reason}"))
        }
        ProcessError::EnvironmentTooLarge => EnvilderError::ProcessStart(
            "Environment too large to start the command (E2BIG).".to_owned(),
        ),
    }
}
