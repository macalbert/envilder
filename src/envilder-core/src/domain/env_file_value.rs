//! How a value is written after a key so that it reads back unaltered.

use super::env_file::{is, is_quote, is_whitespace, parse_env_file_entries};

/// Returns the first representation that reads back as `value`, keeping the
/// delimiter of the value it replaces when that still works. `None` when the
/// format cannot hold it.
pub(super) fn serialize_value(key: &str, value: &[u16], replaced: &[u16]) -> Option<Vec<u16>> {
    candidates(value, existing_quote(replaced))
        .into_iter()
        .find(|candidate| reads_back_as(key, candidate, value))
}

/// Whether the line `key=candidate` loads exactly that key with that value.
pub(super) fn reads_back_as(key: &str, candidate: &[u16], expected: &[u16]) -> bool {
    let mut line: Vec<u16> = key.encode_utf16().collect();
    line.push(u16::from(b'='));
    line.extend_from_slice(candidate);
    line.push(u16::from(b'\n'));
    let entries: Vec<_> = parse_env_file_entries(&line)
        .into_iter()
        .filter(|entry| entry.key != "__proto__")
        .collect();
    entries.iter().all(|entry| entry.key == key)
        && entries.last().is_some_and(|entry| entry.value == expected)
}

fn candidates(value: &[u16], preferred: Option<u16>) -> Vec<Vec<u16>> {
    let has_line_break = value.iter().any(|&unit| is_line_break(unit));
    // Only the escapes of double quotes keep the assignment on one line.
    let quotes = match has_line_break {
        true => *b"\"'`",
        false => *b"'\"`",
    };
    let mut candidates = Vec::new();
    if let Some(quote) = preferred {
        candidates.extend(quoted_candidates(value, quote));
    }
    if !has_line_break {
        candidates.push(value.to_vec());
    }
    for quote in quotes {
        candidates.extend(quoted_candidates(value, quote.into()));
    }
    candidates
}

fn quoted_candidates(value: &[u16], quote: u16) -> Vec<Vec<u16>> {
    if !is_delimiter_safe(value, quote) {
        return Vec::new();
    }
    let raw = surround(value, quote);
    if !is(quote, b'"') {
        return vec![raw];
    }
    // `\n` and `\r` are expanded inside double quotes only: the encoded form
    // carries real line breaks and the raw form carries them written out.
    vec![surround(&encode_line_breaks(value), quote), raw]
}

/// A quote after a backslash stays inside the value; a bare one closes it.
fn is_delimiter_safe(value: &[u16], quote: u16) -> bool {
    value
        .iter()
        .enumerate()
        .all(|(position, &unit)| unit != quote || (position > 0 && is(value[position - 1], b'\\')))
}

fn surround(value: &[u16], quote: u16) -> Vec<u16> {
    let mut quoted = Vec::with_capacity(value.len() + 2);
    quoted.push(quote);
    quoted.extend_from_slice(value);
    quoted.push(quote);
    quoted
}

fn encode_line_breaks(value: &[u16]) -> Vec<u16> {
    let mut encoded = Vec::with_capacity(value.len());
    for &unit in value {
        if !is_line_break(unit) {
            encoded.push(unit);
            continue;
        }
        let name = match is(unit, b'\n') {
            true => b'n',
            false => b'r',
        };
        encoded.extend([u16::from(b'\\'), u16::from(name)]);
    }
    encoded
}

fn existing_quote(replaced: &[u16]) -> Option<u16> {
    let start = replaced.iter().position(|&unit| !is_whitespace(unit))?;
    let end = replaced.iter().rposition(|&unit| !is_whitespace(unit))?;
    let quote = replaced[start];
    (end > start && is_quote(quote) && replaced[end] == quote).then_some(quote)
}

fn is_line_break(unit: u16) -> bool {
    is(unit, b'\n') || is(unit, b'\r')
}
