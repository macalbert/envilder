use envilder_core::domain::json_document::{JsonObject, JsonValue};

/// The entries of a JavaScript object built by assigning `entries` in order:
/// integer-like keys first and a repeated key keeps its last value. The order
/// is the one the core writes JSON in.
pub fn as_javascript_object(
    entries: impl IntoIterator<Item = (Vec<u16>, JsonValue)>,
) -> Vec<(String, JsonValue)> {
    let mut object = JsonObject::default();
    for (key, value) in entries {
        object.insert(key, value);
    }
    let written = JsonValue::Object(object).to_compact_string();
    let Some(JsonValue::Object(ordered)) = JsonValue::parse(&written) else {
        return Vec::new();
    };
    ordered
        .entries()
        .map(|(key, value)| (String::from_utf16_lossy(key), value.clone()))
        .collect()
}
