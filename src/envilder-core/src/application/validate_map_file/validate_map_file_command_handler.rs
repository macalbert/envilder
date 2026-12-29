use serde_json::Error;

use super::validate_map_file_command::ValidateMapFileCommand;
use crate::domain::map_file_validator::{MapFileViolation, validate_map_file};

/// Checks a map file without calling any provider: the JSON parses, the
/// document matches `spec/map-file.v1.json`, and the provider configuration it
/// resolves to (flags over `$config`) is coherent.
pub struct ValidateMapFileCommandHandler;

impl ValidateMapFileCommandHandler {
    pub fn handle(&self, command: &ValidateMapFileCommand) -> Vec<MapFileViolation> {
        match serde_json::from_str(&command.content) {
            Ok(document) => validate_map_file(&document, &command.context),
            Err(error) => vec![MapFileViolation::new(
                "(root)",
                format!(
                    "Invalid JSON in parameter map file: {}{}",
                    command.map_path,
                    describe_parse_location(&command.content, &error)
                ),
            )],
        }
    }
}

/// Where parsing stopped, never what it found there: the surrounding text can
/// be a mapped value or a secret pasted into the file. An empty file has no
/// location worth showing.
fn describe_parse_location(content: &str, error: &Error) -> String {
    if content.trim().is_empty() {
        return String::new();
    }
    let lines: Vec<&str> = content.split('\n').collect();
    let (line, column) = if error.is_eof() {
        (lines.len(), after_last_character(lines[lines.len() - 1]))
    } else if error.column() == 0 {
        // The line break itself is the error: a text left open on the line above.
        let line = error.line() - 1;
        (line, after_last_character(lines[line - 1]))
    } else {
        let line = error.line();
        (line, count_characters(lines[line - 1], error.column()))
    };
    format!(" (line {line}, column {column})")
}

fn after_last_character(line: &str) -> usize {
    line.chars().count() + 1
}

/// The parser counts bytes; an editor counts characters.
fn count_characters(line: &str, byte_count: usize) -> usize {
    line.char_indices()
        .take_while(|(offset, _)| *offset < byte_count)
        .count()
}
