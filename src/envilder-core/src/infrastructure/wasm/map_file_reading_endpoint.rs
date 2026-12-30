use serde::Deserialize;

use super::json_endpoint::respond_with_text;
use crate::domain::json_document::JsonValue;
use crate::domain::map_file::{MapFileProblem, read_config, read_mappings};

#[derive(Deserialize)]
struct Request {
    content: String,
}

pub fn respond_with_config(request: &[u8]) -> Vec<u8> {
    respond(request, |document| {
        Ok(JsonValue::from([
            ("kind", "parsed".into()),
            ("config", read_config(document)?),
        ]))
    })
}

pub fn respond_with_mappings(request: &[u8]) -> Vec<u8> {
    respond(request, |document| {
        let mappings = read_mappings(document)?;
        Ok(JsonValue::from([
            ("kind", "parsed".into()),
            ("config", read_config(document)?),
            ("mappings", mappings),
        ]))
    })
}

fn respond(request: &[u8], read: fn(&JsonValue) -> Result<JsonValue, MapFileProblem>) -> Vec<u8> {
    respond_with_text(request, |Request { content }| {
        JsonValue::parse(&content)
            .ok_or(MapFileProblem::InvalidJson)
            .and_then(|document| read(&document))
            .unwrap_or_else(describe)
            .to_lossless_string()
    })
}

fn describe(problem: MapFileProblem) -> JsonValue {
    match problem {
        MapFileProblem::InvalidJson => JsonValue::from([("kind", "invalidJson".into())]),
        MapFileProblem::InvalidName(message) => JsonValue::from([
            ("kind", "invalidName".into()),
            ("message", message.as_str().into()),
        ]),
    }
}
