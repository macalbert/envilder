const SAFE_PUNCTUATION: &str = "_@%+=:,./-";

pub fn format_argument(argument: &str) -> String {
    let is_safe = !argument.is_empty()
        && argument.chars().all(|character| {
            character.is_ascii_alphanumeric() || SAFE_PUNCTUATION.contains(character)
        });
    if is_safe {
        return argument.to_owned();
    }
    serde_json::Value::from(argument).to_string()
}

/// Arguments are never shown because they can carry secrets.
pub fn format_program(program: &str, arguments: &[String]) -> String {
    let program = format_argument(program);
    if arguments.is_empty() {
        return program;
    }
    format!("{program} \u{2026}")
}
