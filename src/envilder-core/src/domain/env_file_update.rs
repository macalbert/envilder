//! The new content of an env file. Only the managed assignments change: every
//! other byte of the file stays.

use std::collections::{HashMap, HashSet};

use super::env_file::{EnvFileEntry, is, is_whitespace, parse_env_file_entries, skip_while};
use super::env_file_span::{AssignmentSpan, find_assignment_spans};
use super::env_file_value::{reads_back_as, serialize_value};
use super::json_document::array_index;

/// Why nothing may be written. Keys only: the values are the secrets these
/// guards protect.
#[derive(Debug, Clone, PartialEq)]
pub enum EnvFileUpdateProblem {
    Unrepresentable(String),
    StaleAssignments(Vec<String>),
    ValuesLost(Vec<String>),
}

impl EnvFileUpdateProblem {
    pub fn message(&self) -> String {
        match self {
            Self::Unrepresentable(key) => format!(
                "Cannot represent the value for \"{key}\" in a dotenv-compatible format \
                 without data loss"
            ),
            Self::StaleAssignments(keys) => format!(
                "Cannot locate every existing assignment for {}; the previous value would \
                 stay in the file, so nothing was written",
                quote_all(keys)
            ),
            Self::ValuesLost(keys) => format!(
                "Cannot write the environment file without losing or altering {}; nothing \
                 was written",
                quote_all(keys)
            ),
        }
    }
}

/// The variables a file loads, in the order JavaScript lists the keys of an
/// object: integer-like keys first. A repeated key keeps its last value, and
/// `__proto__` never loads.
struct LoadedVariables {
    keys: Vec<String>,
    values: HashMap<String, Vec<u16>>,
}

impl LoadedVariables {
    fn read(content: &[u16]) -> Self {
        let mut keys = Vec::new();
        let mut values = HashMap::new();
        for EnvFileEntry { key, value } in parse_env_file_entries(content) {
            if key == "__proto__" {
                continue;
            }
            if values.insert(key.clone(), value).is_none() {
                keys.push(key);
            }
        }
        keys.sort_by_key(|key| {
            let units: Vec<u16> = key.encode_utf16().collect();
            array_index(&units).map_or((true, 0), |index| (false, index))
        });
        Self { keys, values }
    }
}

/// `existing` is `None` when there is no file yet. The names of `variables`
/// are already valid and unique.
pub fn update_env_file(
    existing: Option<&[u16]>,
    variables: &[EnvFileEntry],
) -> Result<Vec<u16>, EnvFileUpdateProblem> {
    let existing = existing.unwrap_or_default();
    let content = build_content(existing, variables)?;
    check_values_are_preserved(existing, &content, variables)?;
    Ok(content)
}

fn build_content(
    existing: &[u16],
    variables: &[EnvFileEntry],
) -> Result<Vec<u16>, EnvFileUpdateProblem> {
    // A new or empty file has no shape to keep: it ends with a line break, as
    // a POSIX text file does.
    if existing.is_empty() {
        let mut created = render_assignments(variables.iter())?.join(&u16::from(b'\n'));
        if !created.is_empty() {
            created.push(u16::from(b'\n'));
        }
        return Ok(created);
    }
    let (body, ending) = existing.split_at(existing.len() - final_line_break_length(existing));
    let managed: HashMap<&str, &[u16]> = variables
        .iter()
        .map(|variable| (variable.key.as_str(), variable.value.as_slice()))
        .collect();
    let (merged, updated) = replace_assignments(body, &managed)?;
    check_no_assignment_survives(&merged, &managed)?;

    let appended = variables
        .iter()
        .filter(|variable| !updated.contains(&variable.key));
    let mut blocks = vec![merged];
    blocks.extend(render_assignments(appended)?);
    let mut content = blocks.join(structural_line_break(body, ending).as_slice());
    content.extend_from_slice(ending);
    Ok(content)
}

fn final_line_break_length(content: &[u16]) -> usize {
    if content.ends_with(&[u16::from(b'\r'), u16::from(b'\n')]) {
        return 2;
    }
    let ends_with_break = content
        .last()
        .is_some_and(|&unit| is(unit, b'\r') || is(unit, b'\n'));
    usize::from(ends_with_break)
}

/// Returns the merged text and the keys that already had an assignment.
fn replace_assignments(
    body: &[u16],
    managed: &HashMap<&str, &[u16]>,
) -> Result<(Vec<u16>, HashSet<String>), EnvFileUpdateProblem> {
    let mut merged = Vec::with_capacity(body.len());
    let mut updated = HashSet::new();
    let mut copied = 0;
    for span in find_assignment_spans(body) {
        let key = String::from_utf16_lossy(&body[span.key.clone()]);
        let Some(&value) = managed.get(key.as_str()) else {
            continue;
        };
        let replacement = replace_value(body, &span, &key, value)?;
        updated.insert(key);
        let Some(replacement) = replacement else {
            continue;
        };
        merged.extend_from_slice(&body[copied..span.value.start]);
        merged.extend(replacement);
        copied = span.value.end;
    }
    merged.extend_from_slice(&body[copied..]);
    Ok((merged, updated))
}

/// `None` when the assignment already says the right thing: rewriting it would
/// only churn bytes no reader sees.
fn replace_value(
    body: &[u16],
    span: &AssignmentSpan,
    key: &str,
    value: &[u16],
) -> Result<Option<Vec<u16>>, EnvFileUpdateProblem> {
    let replaced = &body[span.value.clone()];
    if reads_back_as(key, replaced, value) {
        return Ok(None);
    }
    // The blanks that stayed on the line are the spacing of the file. A value
    // that began on a later line moves up, as the old one leaves.
    let leading = &replaced[..skip_while(replaced, 0, is_whitespace)];
    let stays_on_the_line = !leading
        .iter()
        .any(|&unit| is(unit, b'\r') || is(unit, b'\n'));
    let mut replacement = match stays_on_the_line {
        true => leading.to_vec(),
        false => Vec::new(),
    };
    replacement.extend(serialize(key, value, replaced)?);
    Ok(Some(replacement))
}

fn serialize(key: &str, value: &[u16], replaced: &[u16]) -> Result<Vec<u16>, EnvFileUpdateProblem> {
    serialize_value(key, value, replaced)
        .ok_or_else(|| EnvFileUpdateProblem::Unrepresentable(key.to_owned()))
}

fn render_assignments<'a>(
    variables: impl Iterator<Item = &'a EnvFileEntry>,
) -> Result<Vec<Vec<u16>>, EnvFileUpdateProblem> {
    variables
        .map(|EnvFileEntry { key, value }| {
            let mut line: Vec<u16> = key.encode_utf16().collect();
            line.push(u16::from(b'='));
            line.extend(serialize(key, value, &[])?);
            Ok(line)
        })
        .collect()
}

/// The break that separates two assignments. One carried inside a value is
/// payload, so only the text outside the spans is searched; the whole body is
/// the last resort.
fn structural_line_break(body: &[u16], ending: &[u16]) -> Vec<u16> {
    if !ending.is_empty() {
        return ending.to_vec();
    }
    let outside = blank_spans(body, |_| true);
    let first = outside
        .iter()
        .position(|&unit| is(unit, b'\r') || is(unit, b'\n'));
    let crlf = [u16::from(b'\r'), u16::from(b'\n')];
    let uses_crlf = match first {
        Some(position) => outside[position..].starts_with(&crlf),
        None => body.windows(2).any(|pair| pair == crlf),
    };
    if uses_crlf {
        return crlf.to_vec();
    }
    match first {
        Some(position) => vec![outside[position]],
        None => vec![u16::from(b'\n')],
    }
}

/// Blanked in place: dropping the spans would join the text around them and
/// invent assignments that were never there.
fn blank_spans(text: &[u16], is_blanked: impl Fn(u16) -> bool) -> Vec<u16> {
    let mut blanked = text.to_vec();
    for span in find_assignment_spans(text) {
        for unit in &mut blanked[span.start..span.end] {
            if is_blanked(*unit) {
                *unit = u16::from(b' ');
            }
        }
    }
    blanked
}

/// The spans and the reader must agree on where an assignment ends. A managed
/// key still read outside them would keep its previous value on disk, hidden
/// behind the appended one.
fn check_no_assignment_survives(
    merged: &[u16],
    managed: &HashMap<&str, &[u16]>,
) -> Result<(), EnvFileUpdateProblem> {
    let remainder = blank_spans(merged, |unit| !is(unit, b'\r') && !is(unit, b'\n'));
    let stale: Vec<String> = LoadedVariables::read(&remainder)
        .keys
        .into_iter()
        .filter(|key| managed.contains_key(key.as_str()))
        .collect();
    if stale.is_empty() {
        return Ok(());
    }
    Err(EnvFileUpdateProblem::StaleAssignments(stale))
}

/// Every managed key reads back as its new value, every other key as before,
/// and no key appears out of nowhere.
fn check_values_are_preserved(
    existing: &[u16],
    content: &[u16],
    variables: &[EnvFileEntry],
) -> Result<(), EnvFileUpdateProblem> {
    let before = LoadedVariables::read(existing);
    let after = LoadedVariables::read(content);
    let managed: HashSet<&str> = variables.iter().map(|it| it.key.as_str()).collect();

    let lost_managed = variables
        .iter()
        .filter(|it| after.values.get(&it.key) != Some(&it.value))
        .map(|it| &it.key);
    let lost_unmanaged = before.keys.iter().filter(|&key| {
        !managed.contains(key.as_str()) && after.values.get(key) != before.values.get(key)
    });
    let appeared = after
        .keys
        .iter()
        .filter(|&key| !managed.contains(key.as_str()) && !before.values.contains_key(key));

    let mut listed = HashSet::new();
    let affected: Vec<String> = lost_managed
        .chain(lost_unmanaged)
        .chain(appeared)
        .filter(|&key| listed.insert(key.as_str()))
        .cloned()
        .collect();
    if affected.is_empty() {
        return Ok(());
    }
    Err(EnvFileUpdateProblem::ValuesLost(affected))
}

fn quote_all(keys: &[String]) -> String {
    let quoted: Vec<String> = keys.iter().map(|key| format!("\"{key}\"")).collect();
    quoted.join(", ")
}
