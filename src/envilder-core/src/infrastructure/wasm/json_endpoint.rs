use serde::Serialize;
use serde::de::DeserializeOwned;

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

/// For responses serde cannot write, such as text holding half a surrogate pair.
pub fn respond_with_text<Request>(request: &[u8], handle: impl FnOnce(Request) -> String) -> Vec<u8>
where
    Request: DeserializeOwned,
{
    match serde_json::from_slice(request) {
        Ok(request) => handle(request).into_bytes(),
        // Never the parser message: it can quote the request.
        Err(error) => to_json(&RejectedRequest {
            error: format!("Invalid core request ({:?} error)", error.classify()),
        })
        .into_bytes(),
    }
}

fn to_json(response: &impl Serialize) -> String {
    serde_json::to_string(response).expect("a response only holds strings")
}
