use super::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name,
};
use super::json_document::{JsonObject, JsonValue};

#[derive(Debug, PartialEq)]
pub enum MapFileProblem {
    InvalidJson,
    InvalidName(String),
}

/// The `$config` of a map file, empty when it declares none.
pub fn read_config(document: &JsonValue) -> Result<JsonValue, MapFileProblem> {
    if *document == JsonValue::Null {
        return Err(MapFileProblem::InvalidJson);
    }
    Ok(config_of(document))
}

pub fn config_of(document: &JsonValue) -> JsonValue {
    match document.get("$config") {
        Some(config @ (JsonValue::Object(_) | JsonValue::Array(_))) => config.clone(),
        _ => JsonValue::Object(JsonObject::default()),
    }
}

/// The variables of a map file: every key outside `$` that holds a string.
pub fn read_mappings(document: &JsonValue) -> Result<JsonValue, MapFileProblem> {
    if *document == JsonValue::Null {
        return Err(MapFileProblem::InvalidJson);
    }
    let mut mappings = JsonObject::default();
    for (key, value) in keyed_values(document) {
        if key.first() == Some(&u16::from(b'$')) {
            continue;
        }
        // Before the string filter, so the name rule covers every declared key.
        check_name(&String::from_utf16_lossy(&key))?;
        if matches!(value, JsonValue::Text(_)) {
            mappings.insert(key, value);
        }
    }
    Ok(JsonValue::Object(mappings))
}

fn check_name(name: &str) -> Result<(), MapFileProblem> {
    if is_valid_environment_variable_name(name) {
        return Ok(());
    }
    Err(MapFileProblem::InvalidName(
        invalid_environment_variable_name_message(name),
    ))
}

// What `Object.entries` lists, so a file that is not an object reads as before.
fn keyed_values(document: &JsonValue) -> Vec<(Vec<u16>, JsonValue)> {
    match document {
        JsonValue::Object(object) => object
            .entries()
            .map(|(key, value)| (key.to_vec(), value.clone()))
            .collect(),
        JsonValue::Array(items) => by_position(items.iter().cloned()),
        JsonValue::Text(text) => by_position(text.iter().map(|unit| JsonValue::Text(vec![*unit]))),
        _ => Vec::new(),
    }
}

fn by_position(values: impl Iterator<Item = JsonValue>) -> Vec<(Vec<u16>, JsonValue)> {
    values
        .enumerate()
        .map(|(position, value)| (position.to_string().encode_utf16().collect(), value))
        .collect()
}
