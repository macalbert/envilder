use envilder_core::application::choose_provider::create_provider::create_provider;
use envilder_core::application::choose_provider::provider_settings::ProviderSettings;
use envilder_core::application::exec_with_secrets::command_line_formatter::{
    format_argument, format_program,
};
use envilder_core::application::exec_with_secrets::exec_with_secrets_command_handler::{
    ExecCommand, ExecEvent, resolve_required_secrets, run_with_secrets,
};
use envilder_core::application::map_file::read_map_file::read_map_file_config;
use envilder_core::domain::child_environment::Platform;
use envilder_core::domain::map_file_path::resolve_map_file_path;
use envilder_core::domain::secret_source::describe_secret_source;

use super::definition::DEFINITION;
use super::output::{Log, reject, report_failure};
use crate::commands::shared::provider_options::provider_overrides;
use crate::commands::shared::sso_login_recovery::{SsoRecovery, with_judged_sso_recovery};
use crate::commands::shared::stop::Stop;
use crate::host::Host;
use crate::parser::options::Options;
use crate::parser::parse::Invocation;
use crate::terminal::output::Output;

const COMPATIBLE_ROOT_OPTIONS: [&str; 4] = ["--map", "--profile", "--provider", "--vault-url"];
const INCOMPATIBLE_ROOT_OPTIONS: [&str; 6] = [
    "--envfile",
    "--push",
    "--key",
    "--value",
    "--secret-path",
    "--ssm-path",
];

pub fn run(host: &Host, output: &mut Output, invocation: Invocation) -> i32 {
    if let Some(problem) = find_forbidden_option(&invocation.options) {
        return reject(output, &format!("error: {problem}"));
    }
    let Some(program) = invocation.operands.first().filter(|it| !it.is_empty()) else {
        let usage = DEFINITION.usage;
        let message = format!("error: Missing command. Usage: envilder exec {usage}");
        return reject(output, &message);
    };
    let arguments = &invocation.operands[1..];
    if let Some(problem) = find_misplaced_root_options(&invocation, program, arguments) {
        return reject(output, &problem);
    }
    let log = Log::of(host);
    let recovery = SsoRecovery::keeping_stdout(host);
    let succeeded = |exit_code: &i32| *exit_code == 0;
    let outcome = with_judged_sso_recovery(output, &recovery, succeeded, |output, _| {
        execute(host, output, &invocation, log)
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
    let settings = ProviderSettings::merge(Some(&file_config), &provider_overrides(options));
    let profile = settings.profile();
    let mut warn = |message: &str| log.message(output, message);
    let provider = create_provider(host.providers, &settings, &mut warn)?;
    let source = describe_secret_source(
        &settings.target_provider()?,
        profile.as_deref(),
        settings.vault_url().as_deref(),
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
