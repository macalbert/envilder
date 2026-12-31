use envilder_core::domain::child_environment::Platform;
use envilder_core::domain::github_actions::{inert_log_line, mask_command};

use super::command_line::commands::{CommandKind, ENVILDER_FAILURE};
use super::command_line::parser::{Invocation, Options};
use super::error_presenter::render_error;
use super::output::Output;
use super::provider_setup::{Configuration, Stop, create_provider_warning_with};
use super::pull::resolved_lines;
use super::recovery::sso_login_recovery::{SsoRecovery, with_judged_sso_recovery};
use super::run::Host;
use super::style::Palette;
use crate::application::exec_with_secrets::command_line_formatter::{
    format_argument, format_program,
};
use crate::application::exec_with_secrets::exec_with_secrets_command_handler::{
    ExecCommand, ExecEvent, resolve_required_secrets, run_with_secrets,
};
use crate::application::map_file::read_map_file::read_map_file_config;
use crate::domain::cli_error::CliError;
use crate::domain::map_file_path::resolve_map_file_path;
use crate::domain::secret_source::describe_secret_source;

const NOT_EXECUTABLE: i32 = 126;
const NOT_FOUND: i32 = 127;

const COMPATIBLE_ROOT_OPTIONS: [&str; 4] = ["--map", "--profile", "--provider", "--vault-url"];
const INCOMPATIBLE_ROOT_OPTIONS: [&str; 6] = [
    "--envfile",
    "--push",
    "--key",
    "--value",
    "--secret-path",
    "--ssm-path",
];

#[derive(Clone, Copy)]
enum Log {
    Plain,
    GitHubActions,
}

impl Log {
    fn of(host: &Host) -> Self {
        match (host.environment)("GITHUB_ACTIONS").as_deref() {
            Some("true") => Self::GitHubActions,
            _ => Self::Plain,
        }
    }

    fn message(self, output: &mut Output, message: &str) {
        match self {
            Self::Plain => output.error_line(message),
            Self::GitHubActions => output.error_line(&inert_log_line(message)),
        }
    }

    fn mask(self, output: &mut Output, value: &str) -> Result<(), CliError> {
        match self {
            Self::Plain => Ok(()),
            Self::GitHubActions => {
                output
                    .deliver_error_line(&mask_command(value))
                    .map_err(|error| {
                        CliError::SecretOperation(format!("Cannot mask the secrets: {error}"))
                    })
            }
        }
    }

    fn event(self, output: &mut Output, event: ExecEvent) -> Result<(), CliError> {
        match event {
            ExecEvent::Mask(value) => return self.mask(output, value),
            ExecEvent::Warning(message) | ExecEvent::Summary(message) => {
                self.message(output, message);
            }
            ExecEvent::ResolvedBeforeFailing([]) => {}
            ExecEvent::ResolvedBeforeFailing(resolved) => {
                for line in resolved_lines(output.palette, resolved) {
                    self.message(output, &line);
                }
            }
        }
        Ok(())
    }
}

pub fn run(host: &Host, output: &mut Output, invocation: &Invocation) -> i32 {
    if let Some(problem) = find_forbidden_option(&invocation.options) {
        return reject(output, &format!("error: {problem}"));
    }
    let Some(program) = invocation.operands.first().filter(|it| !it.is_empty()) else {
        let usage = CommandKind::Exec.spec().usage;
        let message = format!("error: Missing command. Usage: envilder exec {usage}");
        return reject(output, &message);
    };
    let arguments = &invocation.operands[1..];
    if let Some(problem) = find_misplaced_root_options(invocation, program, arguments) {
        return reject(output, &problem);
    }
    let log = Log::of(host);
    let recovery = SsoRecovery::keeping_stdout(host);
    let succeeded = |exit_code: &i32| *exit_code == 0;
    let outcome = with_judged_sso_recovery(output, &recovery, succeeded, |output, _| {
        execute(host, output, invocation, log)
    });
    match outcome {
        Ok(exit_code) => exit_code,
        Err(stop) => report_failure(output, log, stop),
    }
}

/// The command starts only after every secret resolved, so a retry never starts it twice.
fn execute(
    host: &Host,
    output: &mut Output,
    invocation: &Invocation,
    log: Log,
) -> Result<i32, Stop> {
    let options = &invocation.options;
    let map_path = resolve_map_file_path(options.value("--map"), |it| host.files.exists(it))?;
    let file_config = read_map_file_config(host.files, &map_path)?;
    let configuration = Configuration::merge(Some(&file_config), options);
    let profile = configuration.profile();
    let mut warn = |message: &str| log.message(output, message);
    let provider = create_provider_warning_with(&mut warn, host.providers, &configuration)?;
    let source = describe_secret_source(
        &configuration.target_provider()?,
        profile.as_deref(),
        configuration.vault_url().as_deref(),
    );
    let platform = platform_of(host);
    let mut report = |event: ExecEvent| log.event(output, event);
    let secrets = resolve_required_secrets(
        host.files,
        provider.as_ref(),
        &map_path,
        platform,
        &mut report,
    )?;
    let command = ExecCommand {
        program: &invocation.operands[0],
        arguments: &invocation.operands[1..],
        source: &source,
    };
    let mut report = |event: ExecEvent| {
        log.event(output, event)?;
        output.flush();
        Ok(())
    };
    let exit_code = run_with_secrets(host.processes, &command, &secrets, platform, &mut report)?;
    // Windows exit codes use all 32 bits.
    Ok(exit_code as i32)
}

fn platform_of(host: &Host) -> Platform {
    if host.terminal.is_windows {
        return Platform::Windows;
    }
    Platform::Posix
}

fn report_failure(output: &mut Output, log: Log, stop: Stop) -> i32 {
    let palette = output.palette;
    let (rendered, exit_code) = match stop {
        Stop::Reported | Stop::Interrupted => return ENVILDER_FAILURE.into(),
        Stop::Error(error) => render_failure(palette, &error),
    };
    for line in rendered.split('\n') {
        log.message(output, line);
    }
    exit_code
}

fn render_failure(palette: Palette, error: &CliError) -> (String, i32) {
    match error {
        CliError::CommandNotFound(message) => (palette.red(message), NOT_FOUND),
        CliError::CommandNotExecutable(message) => (palette.red(message), NOT_EXECUTABLE),
        _ => (render_error(palette, error), ENVILDER_FAILURE.into()),
    }
}

fn reject(output: &mut Output, message: &str) -> i32 {
    let message = output.palette.red(message);
    output.error_line(&message);
    ENVILDER_FAILURE.into()
}

fn find_forbidden_option(options: &Options) -> Option<&'static str> {
    if options.is_set("--envfile") {
        return Some(
            "--envfile cannot be used with exec: exec mode never reads or writes a .env file.",
        );
    }
    if options.is_set("--push") {
        return Some("--push cannot be used with exec.");
    }
    let single_secret = ["--key", "--value", "--secret-path", "--ssm-path"];
    single_secret
        .iter()
        .any(|it| options.is_set(it))
        .then_some("Single-secret push options cannot be used with exec.")
}

/// Unsupported options are named only: their values can be secrets.
fn find_misplaced_root_options(
    invocation: &Invocation,
    program: &str,
    arguments: &[String],
) -> Option<String> {
    let compatible = present(&invocation.root, &COMPATIBLE_ROOT_OPTIONS);
    let incompatible = present(&invocation.root, &INCOMPATIBLE_ROOT_OPTIONS);
    if compatible.is_empty() && incompatible.is_empty() {
        return None;
    }

    let mut lines = vec!["error: Put envilder options after \"exec\".".to_owned()];
    if !compatible.is_empty() {
        let moved = assignments(&invocation.root)
            .chain(assignments(&invocation.options))
            .collect::<Vec<_>>()
            .join(" ");
        lines[0] = format!(
            "error: Put envilder options after \"exec\": envilder exec {moved} -- {}",
            format_program(program, arguments)
        );
    }
    if !incompatible.is_empty() {
        lines.push(format!(
            "{} cannot be used with exec.",
            incompatible.join(", ")
        ));
    }
    Some(lines.join("\n"))
}

fn present(options: &Options, names: &[&'static str]) -> Vec<&'static str> {
    names
        .iter()
        .copied()
        .filter(|it| options.is_set(it))
        .collect()
}

fn assignments(options: &Options) -> impl Iterator<Item = String> {
    COMPATIBLE_ROOT_OPTIONS.iter().filter_map(|name| {
        let value = options.value(name)?;
        Some(format_argument(&format!("{name}={value}")))
    })
}
