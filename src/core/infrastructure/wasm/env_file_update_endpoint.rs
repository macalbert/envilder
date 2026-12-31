use super::json_endpoint::respond_with_document;
use crate::domain::env_file::EnvFileEntry;
use crate::domain::env_file_update::update_env_file;
use crate::domain::json_document::JsonValue;

pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        let existing = match document.get("existingContent")? {
            JsonValue::Null => None,
            JsonValue::Text(content) => Some(content.as_slice()),
            _ => return None,
        };
        let JsonValue::Array(variables) = document.get("variables")? else {
            return None;
        };
        let variables = variables
            .iter()
            .map(read_variable)
            .collect::<Option<Vec<_>>>()?;
        Some(match update_env_file(existing, &variables) {
            Ok(content) => JsonValue::from([("content", JsonValue::Text(content))]),
            Err(problem) => JsonValue::from([("problem", problem.message().as_str().into())]),
        })
    })
}

fn read_variable(variable: &JsonValue) -> Option<EnvFileEntry> {
    let (JsonValue::Text(key), JsonValue::Text(value)) =
        (variable.get("key")?, variable.get("value")?)
    else {
        return None;
    };
    Some(EnvFileEntry {
        key: String::from_utf16(key).ok()?,
        value: value.clone(),
    })
}
