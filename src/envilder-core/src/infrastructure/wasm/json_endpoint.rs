use serde::Serialize;
use serde::de::DeserializeOwned;
use serde_json::error::Category;

use crate::domain::json_document::JsonValue;

#[derive(Serialize)]
struct RejectedRequest {
    error: String,
}

pub fn respond_with<Request, Response>(
    request: &[u8],
    handle: impl FnOnce(Request) -> Response,
) -> Vec<u8>
where
    Request: DeserializeOwned,
    Response: Serialize,
{
    respond_with_text(request, |request| to_json(&handle(request)))
}

/// For requests and responses serde cannot handle, such as text holding half a
/// surrogate pair. `handle` returns `None` when the request lacks a field.
pub fn respond_with_document(
    request: &[u8],
    handle: impl FnOnce(&JsonValue) -> Option<JsonValue>,
) -> Vec<u8> {
    let document = std::str::from_utf8(request).ok().and_then(JsonValue::parse);
    let Some(document) = document else {
        return rejection(Category::Syntax);
    };
    match handle(&document) {
        Some(response) => response.to_compact_string().into_bytes(),
        None => rejection(Category::Data),
    }
}

/// For responses serde cannot write, such as text holding half a surrogate pair.
pub fn respond_with_text<Request>(request: &[u8], handle: impl FnOnce(Request) -> String) -> Vec<u8>
where
    Request: DeserializeOwned,
{
    match serde_json::from_slice(request) {
        Ok(request) => handle(request).into_bytes(),
        // Never the parser message: it can quote the request.
        Err(error) => rejection(error.classify()),
    }
}

fn rejection(category: Category) -> Vec<u8> {
    to_json(&RejectedRequest {
        error: format!("Invalid core request ({category:?} error)"),
    })
    .into_bytes()
}

fn to_json(response: &impl Serialize) -> String {
    serde_json::to_string(response).expect("a response only holds strings")
}
