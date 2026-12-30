use std::ops::Range;

use super::environment_variable_name::is_ecmascript_whitespace;

const QUOTES: [u8; 3] = *b"'\"`";

/// One `KEY=value` assignment of an env file. The value is UTF-16 text, as
/// JavaScript holds it.
#[derive(Debug, Clone, PartialEq)]
pub struct EnvFileEntry {
    pub key: String,
    pub value: Vec<u16>,
}

struct Assignment {
    key: Range<usize>,
    value: Range<usize>,
    end: usize,
}

/// Every assignment of an env file in file order, read with the grammar of
/// dotenv 17 plus `/` in keys, which map files use as a hierarchy separator.
pub fn parse_env_file_entries(content: &[u16]) -> Vec<EnvFileEntry> {
    let text = normalize_line_breaks(content);
    let mut entries = Vec::new();
    let mut position = 0;
    while position < text.len() {
        let Some(assignment) = read_assignment_at_line_start(&text, position) else {
            position += 1;
            continue;
        };
        position = assignment.end;
        entries.push(EnvFileEntry {
            key: String::from_utf16_lossy(&text[assignment.key]),
            value: read_value(&text[assignment.value]),
        });
    }
    entries
}

fn normalize_line_breaks(content: &[u16]) -> Vec<u16> {
    let mut text = Vec::with_capacity(content.len());
    let mut after_carriage_return = false;
    for &unit in content {
        let is_second_half = after_carriage_return && is(unit, b'\n');
        after_carriage_return = is(unit, b'\r');
        if is_second_half {
            continue;
        }
        text.push(match after_carriage_return {
            true => u16::from(b'\n'),
            false => unit,
        });
    }
    text
}

fn read_assignment_at_line_start(text: &[u16], start: usize) -> Option<Assignment> {
    if !is_line_start(text, start) {
        return None;
    }
    let indented = skip_while(text, start, is_blank);
    skip_export(text, indented)
        .and_then(|key_start| read_assignment(text, key_start))
        .or_else(|| read_assignment(text, indented))
}

pub(super) fn skip_export(text: &[u16], start: usize) -> Option<usize> {
    let word = "export".encode_utf16();
    let after_word = start + word.clone().count();
    if !text.get(start..after_word)?.iter().copied().eq(word) {
        return None;
    }
    let after_blanks = skip_while(text, after_word, is_whitespace);
    (after_blanks > after_word).then_some(after_blanks)
}

fn read_assignment(text: &[u16], key_start: usize) -> Option<Assignment> {
    let key_end = skip_while(text, key_start, is_key_unit);
    if key_end == key_start {
        return None;
    }
    let value_start = skip_separator(text, key_end)?;
    let (value_end, end) = find_value_end(text, value_start)?;
    Some(Assignment {
        key: key_start..key_end,
        value: value_start..value_end,
        end,
    })
}

/// `=` with blanks before it, or `:` followed by a blank.
fn skip_separator(text: &[u16], key_end: usize) -> Option<usize> {
    let equals = skip_while(text, key_end, is_whitespace);
    if is_at(text, equals, b'=') {
        return Some(equals + 1);
    }
    let is_colon = is_at(text, key_end, b':')
        && text
            .get(key_end + 1)
            .is_some_and(|&unit| is_whitespace(unit));
    is_colon.then_some(key_end + 2)
}

/// Returns where the value and the whole assignment end.
fn find_value_end(text: &[u16], start: usize) -> Option<(usize, usize)> {
    find_quoted_value_end(text, start)
        .or_else(|| find_unquoted_value_end(text, start))
        .or_else(|| Some((start, find_assignment_end(text, start)?)))
}

/// A quote preceded by a backslash may close the value or be part of it: the
/// furthest one that leaves a valid rest of line wins.
fn find_quoted_value_end(text: &[u16], start: usize) -> Option<(usize, usize)> {
    let opening = skip_while(text, start, is_whitespace);
    let quote = *text.get(opening).filter(|&&unit| is_quote(unit))?;
    let mut closings = Vec::new();
    for position in opening + 1..text.len() {
        if text[position] != quote {
            continue;
        }
        closings.push(position);
        if !is(text[position - 1], b'\\') {
            break;
        }
    }
    closings.into_iter().rev().find_map(|closing| {
        let end = find_assignment_end(text, closing + 1)?;
        Some((closing + 1, end))
    })
}

fn find_unquoted_value_end(text: &[u16], start: usize) -> Option<(usize, usize)> {
    let end = skip_while(text, start, |unit| !is(unit, b'#') && !is(unit, b'\n'));
    if end == start {
        return None;
    }
    Some((end, find_assignment_end(text, end)?))
}

/// After a value only blanks and a comment may follow on its line.
fn find_assignment_end(text: &[u16], value_end: usize) -> Option<usize> {
    let next = skip_while(text, value_end, is_whitespace);
    if next == text.len() {
        return Some(next);
    }
    if is(text[next], b'#') {
        return Some(skip_while(text, next, |unit| !is_line_terminator(unit)));
    }
    let last_break = text[value_end..next]
        .iter()
        .rposition(|&unit| is_line_terminator(unit))?;
    Some(value_end + last_break)
}

fn read_value(raw: &[u16]) -> Vec<u16> {
    let trimmed = trim(raw);
    let unquoted = strip_quoted_lines(trimmed);
    if !trimmed.first().is_some_and(|&unit| is(unit, b'"')) {
        return unquoted;
    }
    expand_line_break_escapes(&unquoted)
}

fn trim(value: &[u16]) -> &[u16] {
    let Some(start) = value.iter().position(|&unit| !is_whitespace(unit)) else {
        return &[];
    };
    let end = value
        .iter()
        .rposition(|&unit| !is_whitespace(unit))
        .map_or(start, |last| last + 1);
    &value[start..end]
}

/// Removes the pair of quotes of every run that starts a line with a quote and
/// ends one with the same quote.
fn strip_quoted_lines(value: &[u16]) -> Vec<u16> {
    let mut stripped = Vec::with_capacity(value.len());
    let mut position = 0;
    while position < value.len() {
        let Some(closing) = find_closing_line_quote(value, position) else {
            stripped.push(value[position]);
            position += 1;
            continue;
        };
        stripped.extend_from_slice(&value[position + 1..closing]);
        position = closing + 1;
    }
    stripped
}

fn find_closing_line_quote(value: &[u16], opening: usize) -> Option<usize> {
    let quote = value[opening];
    if !is_line_start(value, opening) || !is_quote(quote) {
        return None;
    }
    (opening + 1..value.len()).rev().find(|&position| {
        value[position] == quote
            && value
                .get(position + 1)
                .is_none_or(|&unit| is_line_terminator(unit))
    })
}

fn expand_line_break_escapes(value: &[u16]) -> Vec<u16> {
    let mut expanded = Vec::with_capacity(value.len());
    let mut units = value.iter().copied().peekable();
    while let Some(unit) = units.next() {
        let escaped = units.peek().and_then(|&next| line_break_named_by(next));
        let Some(line_break) = escaped.filter(|_| is(unit, b'\\')) else {
            expanded.push(unit);
            continue;
        };
        units.next();
        expanded.push(u16::from(line_break));
    }
    expanded
}

fn line_break_named_by(unit: u16) -> Option<u8> {
    match u8::try_from(unit).ok()? {
        b'n' => Some(b'\n'),
        b'r' => Some(b'\r'),
        _ => None,
    }
}

pub(super) fn skip_while(text: &[u16], start: usize, matches: impl Fn(u16) -> bool) -> usize {
    text[start..]
        .iter()
        .position(|&unit| !matches(unit))
        .map_or(text.len(), |offset| start + offset)
}

pub(super) fn is(unit: u16, ascii: u8) -> bool {
    unit == u16::from(ascii)
}

pub(super) fn is_at(text: &[u16], position: usize, ascii: u8) -> bool {
    text.get(position).is_some_and(|&unit| is(unit, ascii))
}

pub(super) fn is_quote(unit: u16) -> bool {
    QUOTES.iter().any(|&quote| is(unit, quote))
}

pub(super) fn is_line_start(text: &[u16], position: usize) -> bool {
    position == 0 || is_line_terminator(text[position - 1])
}

pub(super) fn is_line_terminator(unit: u16) -> bool {
    matches!(unit, 0x0a | 0x0d | 0x2028 | 0x2029)
}

pub(super) fn is_whitespace(unit: u16) -> bool {
    char::from_u32(unit.into()).is_some_and(is_ecmascript_whitespace)
}

pub(super) fn is_blank(unit: u16) -> bool {
    is_whitespace(unit) && !is_line_terminator(unit)
}

pub(super) fn is_key_unit(unit: u16) -> bool {
    u8::try_from(unit)
        .is_ok_and(|byte| byte.is_ascii_alphanumeric() || matches!(byte, b'_' | b'.' | b'/' | b'-'))
}
