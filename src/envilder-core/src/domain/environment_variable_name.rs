//! Which strings are usable as environment variable names.
//!
//! The rule enforces one invariant: an accepted name must survive a `.env`
//! round-trip as itself and nothing else. It is an allowlist because anything
//! outside it is either lost when the line is read back or read back as a
//! different assignment (`=`, CR, LF, U+2028 and U+2029).
//!
//! Dotted and hyphenated names stay valid, and so does `/`, which map files
//! use for hierarchical names (`Database/Password`).

/// Inside the allowlist, but JavaScript `.env` readers assign it through the
/// `Object.prototype` accessor, so it is written and never read back.
const UNSUPPORTED_NAME: &str = "__proto__";

pub fn is_valid_environment_variable_name(name: &str) -> bool {
    !name.is_empty() && name.chars().all(is_name_character) && name != UNSUPPORTED_NAME
}

/// Explains why a name was rejected. Only the name is echoed, quoted, and
/// never the mapped value.
pub fn invalid_environment_variable_name_message(name: &str) -> String {
    if name.chars().all(is_whitespace) {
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

/// Quotes an untrusted name, so a name carrying a line terminator cannot break
/// a message across lines. JSON leaves U+2028 and U+2029 as they are.
pub fn quote_name(name: &str) -> String {
    serde_json::Value::from(name)
        .to_string()
        .replace('\u{2028}', "\\u2028")
        .replace('\u{2029}', "\\u2029")
}

/// Whitespace as ECMAScript defines it, which the published messages follow:
/// it includes the byte order mark and leaves out U+0085.
pub(crate) fn is_whitespace(character: char) -> bool {
    character == '\u{feff}' || (character.is_whitespace() && character != '\u{85}')
}

fn is_name_character(character: char) -> bool {
    character.is_ascii_alphanumeric() || matches!(character, '_' | '.' | '/' | '-')
}
