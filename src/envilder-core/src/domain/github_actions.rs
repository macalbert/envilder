//! What the GitHub Actions runner reads from the output of a step.

use super::environment_variable_name::is_ecmascript_whitespace;

/// The workflow command that hides a value in the logs from then on.
pub fn mask_command(value: &str) -> String {
    let escaped = value
        .replace('%', "%25")
        .replace('\r', "%0D")
        .replace('\n', "%0A");
    format!("::add-mask::{escaped}")
}

/// One line the runner cannot read as a workflow command.
pub fn inert_log_line(message: &str) -> String {
    let line = message
        .replace('\r', "\\r")
        .replace('\n', "\\n")
        // The legacy syntax is recognized anywhere in a line.
        .replace("##[", "#\\#[");
    // .NET trims NEL too before looking for `::`.
    let command = line.trim_start_matches(|it| it == '\u{85}' || is_ecmascript_whitespace(it));
    if !command.starts_with("::") {
        return line;
    }
    let indent = &line[..line.len() - command.len()];
    format!("{indent}\\{command}")
}
