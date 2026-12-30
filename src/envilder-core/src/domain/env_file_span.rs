//! Where each assignment of an env file sits, in the text as it is on disk.
//! The reading grammar of [`super::env_file`] over unnormalized line breaks,
//! split so that everything around a value can be put back.

use std::ops::Range;

use super::env_file::{
    is, is_at, is_blank, is_key_unit, is_line_start, is_line_terminator, is_quote, is_whitespace,
    skip_export, skip_while,
};

/// `prefix key separator value padding comment`, contiguous. The blanks before
/// an inline comment belong to the padding, never to the value.
pub(super) struct AssignmentSpan {
    pub(super) start: usize,
    pub(super) key: Range<usize>,
    pub(super) value: Range<usize>,
    pub(super) end: usize,
}

pub(super) fn find_assignment_spans(text: &[u16]) -> Vec<AssignmentSpan> {
    let mut spans = Vec::new();
    let mut position = 0;
    while position < text.len() {
        let Some(span) = read_span_at_line_start(text, position) else {
            position += 1;
            continue;
        };
        position = span.end;
        spans.push(span);
    }
    spans
}

/// The blanks before the key stop at a line break, so a span starts on the
/// line of its key and a file of blank lines is read once.
fn read_span_at_line_start(text: &[u16], start: usize) -> Option<AssignmentSpan> {
    if !is_line_start(text, start) {
        return None;
    }
    let indented = skip_while(text, start, is_blank);
    skip_export(text, indented)
        .and_then(|key_start| read_span(text, start, key_start))
        .or_else(|| read_span(text, start, indented))
}

fn read_span(text: &[u16], start: usize, key_start: usize) -> Option<AssignmentSpan> {
    let key_end = skip_while(text, key_start, is_key_unit);
    if key_end == key_start {
        return None;
    }
    let (value_start, value_end, end) = find_value(text, find_separator_ends(text, key_end)?)?;
    Some(AssignmentSpan {
        start,
        key: key_start..key_end,
        value: value_start..value_end,
        end,
    })
}

/// The first and last positions where the separator may end: the blanks after
/// it go to the value unless the value cannot start there.
fn find_separator_ends(text: &[u16], key_end: usize) -> Option<(usize, usize)> {
    let equals = skip_while(text, key_end, is_whitespace);
    if is_at(text, equals, b'=') {
        return Some((equals + 1, skip_while(text, equals + 1, is_whitespace)));
    }
    let is_colon = is_at(text, key_end, b':')
        && text
            .get(key_end + 1)
            .is_some_and(|&unit| is_whitespace(unit));
    is_colon.then(|| (key_end + 2, skip_while(text, key_end + 1, is_whitespace)))
}

/// Where the value starts and ends, and where the assignment ends.
fn find_value(text: &[u16], (first, last): (usize, usize)) -> Option<(usize, usize, usize)> {
    if let Some((value_end, end)) = find_quoted_value(text, last) {
        return Some((first, value_end, end));
    }
    (first..=last).find_map(|start| {
        let (value_end, end) = find_unquoted_value(text, start)?;
        Some((start, value_end, end))
    })
}

/// A quote preceded by a backslash may close the value or be part of it: the
/// furthest one that leaves a valid rest of line wins.
fn find_quoted_value(text: &[u16], opening: usize) -> Option<(usize, usize)> {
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
        let end = find_end_of_assignment(text, closing + 1)?;
        Some((closing + 1, end))
    })
}

/// The shortest run of words after which the line can end.
fn find_unquoted_value(text: &[u16], start: usize) -> Option<(usize, usize)> {
    let mut value_end = start;
    loop {
        if let Some(end) = find_end_of_assignment(text, value_end) {
            return Some((value_end, end));
        }
        let next = skip_while(text, value_end, is_padding);
        let unit = *text.get(next)?;
        if is(unit, b'#') || is_whitespace(unit) {
            return None;
        }
        value_end = next + 1;
    }
}

/// Padding and an optional comment, then the end of a line. A position between
/// a CR and its LF is not one, or the rest of a value could be left behind.
fn find_end_of_assignment(text: &[u16], value_end: usize) -> Option<usize> {
    let after_padding = skip_while(text, value_end, is_padding);
    if is_at(text, after_padding, b'#') {
        return Some(skip_while(text, after_padding, |unit| {
            !is_line_terminator(unit)
        }));
    }
    (value_end..=after_padding)
        .rev()
        .find(|&position| is_end_of_line(text, position))
}

fn is_end_of_line(text: &[u16], position: usize) -> bool {
    let ends_here = text
        .get(position)
        .is_none_or(|&unit| is_line_terminator(unit));
    ends_here && (position == 0 || !is(text[position - 1], b'\r'))
}

fn is_padding(unit: u16) -> bool {
    is_whitespace(unit) && !is(unit, b'\r') && !is(unit, b'\n')
}
