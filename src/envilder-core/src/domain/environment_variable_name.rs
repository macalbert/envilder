// JavaScript .env readers lose it: assigning it hits the Object.prototype accessor.
const UNSUPPORTED_NAME: &str = "__proto__";

// An allowlist, so a name cannot open a second assignment when read back from .env (#511).
pub fn is_valid_environment_variable_name(name: &str) -> bool {
    !name.is_empty() && name.chars().all(is_name_character) && name != UNSUPPORTED_NAME
}

pub fn invalid_environment_variable_name_message(name: &str) -> String {
    if name.chars().all(is_ecmascript_whitespace) {
        return "Environment variable name cannot be empty".to_owned();
    }
    let quoted = quote_name(name);
    if name == UNSUPPORTED_NAME {
        return format!(
            "Unsupported environment variable name {quoted}: \
             a .env parser cannot read this name back, so it would be written \
             but never resolved"
        );
    }
    format!(
        "Invalid environment variable name {quoted}: names may only \
         contain letters, digits, underscore, dot, hyphen and slash, so that \
         they can be read back from a .env file"
    )
}

pub fn quote_name(name: &str) -> String {
    serde_json::Value::from(name)
        .to_string()
        .replace('\u{2028}', "\\u2028")
        .replace('\u{2029}', "\\u2029")
}

pub(crate) fn is_ecmascript_whitespace(character: char) -> bool {
    character == '\u{feff}' || (character.is_whitespace() && character != '\u{85}')
}

fn is_name_character(character: char) -> bool {
    character.is_ascii_alphanumeric() || matches!(character, '_' | '.' | '/' | '-')
}
