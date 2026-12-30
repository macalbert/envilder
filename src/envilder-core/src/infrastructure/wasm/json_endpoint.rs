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
    match serde_json::from_slice(request) {
        Ok(request) => to_json(&handle(request)),
        // Never the parser message: it can quote the request.
        Err(error) => to_json(&RejectedRequest {
            error: format!("Invalid core request ({:?} error)", error.classify()),
        }),
    }
}

fn to_json(response: &impl Serialize) -> Vec<u8> {
    serde_json::to_vec(response).expect("a response only holds strings")
}
