use super::command_line::commands::CommandKind;
use super::command_line::parser::{Invocation, Options};
use super::not_available::Unavailable;
use super::output::Output;
use crate::application::exec_with_secrets::command_line_formatter::{
    format_argument, format_program,
};

const ENVILDER_FAILURE: u8 = 125;
const COMPATIBLE_ROOT_OPTIONS: [&str; 4] = ["--map", "--profile", "--provider", "--vault-url"];
const INCOMPATIBLE_ROOT_OPTIONS: [&str; 6] = [
    "--envfile",
    "--push",
    "--key",
    "--value",
    "--secret-path",
    "--ssm-path",
];

pub fn run(output: &mut Output, invocation: &Invocation) -> u8 {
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
    Unavailable::Exec.report(output)
}

fn reject(output: &mut Output, message: &str) -> u8 {
    let message = output.palette.red(message);
    output.error_line(&message);
    ENVILDER_FAILURE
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

/// Options exec supports are shown moved after it; the others are named only,
/// because their values can be secrets.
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
