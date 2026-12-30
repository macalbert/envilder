use envilder_core::domain::json_document::{JsonObject, JsonValue};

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
