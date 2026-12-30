use std::sync::Mutex;

use async_trait::async_trait;
use azure_core::Bytes;
use azure_core::http::headers::Headers;
use azure_core::http::{AsyncRawResponse, Body, HttpClient, Request, StatusCode};

/// Answers every token request and keeps what was sent.
#[derive(Debug, Default)]
pub struct FakeTokenEndpoint(Mutex<String>);

impl FakeTokenEndpoint {
    pub fn last_body(&self) -> String {
        self.0.lock().unwrap().clone()
    }
}

#[async_trait]
impl HttpClient for FakeTokenEndpoint {
    async fn execute_request(&self, request: &Request) -> azure_core::Result<AsyncRawResponse> {
        if let Body::Bytes(body) = request.body() {
            *self.0.lock().unwrap() = String::from_utf8_lossy(body).into_owned();
        }
        let token = r#"{"access_token":"fake-token","expires_in":3600,"token_type":"Bearer"}"#;
        Ok(AsyncRawResponse::from_bytes(
            StatusCode::Ok,
            Headers::new(),
            Bytes::from(token),
        ))
    }
}
