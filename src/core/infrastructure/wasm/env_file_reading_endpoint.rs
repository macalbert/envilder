use super::json_endpoint::respond_with_document;
use crate::domain::env_file::{EnvFileEntry, parse_env_file_entries};
use crate::domain::json_document::JsonValue;

pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        let JsonValue::Text(content) = document.get("content")? else {
            return None;
        };
        let entries = parse_env_file_entries(content);
        Some(JsonValue::from([(
            "entries",
            JsonValue::Array(entries.into_iter().map(describe).collect()),
        )]))
    })
}

fn describe(entry: EnvFileEntry) -> JsonValue {
    JsonValue::from([
        ("key", entry.key.as_str().into()),
        ("value", JsonValue::Text(entry.value)),
    ])
}
