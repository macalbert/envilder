use serde_json::Error;

use super::validate_map_file_command::ValidateMapFileCommand;
use crate::domain::map_file_validator::{MapFileViolation, validate_map_file};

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

fn describe_parse_location(content: &str, error: &Error) -> String {
    if content.trim().is_empty() {
        return String::new();
    }
    let (line, column) = locate_parse_error(content, error);
    format!(" (line {line}, column {column})")
}

fn locate_parse_error(content: &str, error: &Error) -> (usize, usize) {
    let lines: Vec<&str> = content.split('\n').collect();
    if error.is_eof() {
        return end_of_line(&lines, lines.len());
    }
    let stopped_at_line_break = error.column() == 0;
    if stopped_at_line_break {
        return end_of_line(&lines, error.line() - 1);
    }
    let line = error.line();
    (
        line,
        byte_to_character_column(lines[line - 1], error.column()),
    )
}

fn end_of_line(lines: &[&str], line: usize) -> (usize, usize) {
    (line, lines[line - 1].chars().count() + 1)
}

fn byte_to_character_column(line: &str, byte_column: usize) -> usize {
    line.char_indices()
        .take_while(|(offset, _)| *offset < byte_column)
        .count()
}
