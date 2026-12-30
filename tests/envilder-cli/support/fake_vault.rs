#![allow(dead_code)]

use std::collections::BTreeMap;
use std::sync::{Arc, Mutex};

use async_trait::async_trait;
use azure_core::Bytes;
use azure_core::credentials::{AccessToken, TokenCredential, TokenRequestOptions};
use azure_core::http::headers::{AUTHORIZATION, Headers, WWW_AUTHENTICATE};
use azure_core::http::{AsyncRawResponse, Body, HttpClient, Method, Request, StatusCode};
use azure_core::time::{Duration, OffsetDateTime};

pub const VAULT_URL: &str = "https://fake.vault.azure.net";

const CHALLENGE: &str = r#"Bearer authorization="https://login.microsoftonline.com/fake-tenant", resource="https://vault.azure.net""#;

#[derive(Debug)]
pub struct Secret {
    pub value: String,
    pub enabled: bool,
}

#[derive(Debug, Default)]
pub struct FakeVault {
    pub secrets: Mutex<BTreeMap<String, Secret>>,
    /// Status and message answered to every authorized request.
    pub failure: Mutex<Option<(u16, &'static str)>>,
    /// Method and path of every authorized request.
    pub requests: Mutex<Vec<String>>,
    pub page_size: usize,
}

impl FakeVault {
    pub fn with(secrets: &[(&str, &str, bool)]) -> Arc<Self> {
        let vault = Self {
            page_size: 2,
            ..Self::default()
        };
        for (name, value, enabled) in secrets {
            let secret = Secret {
                value: (*value).to_owned(),
                enabled: *enabled,
            };
            vault
                .secrets
                .lock()
                .unwrap()
                .insert((*name).to_owned(), secret);
        }
        Arc::new(vault)
    }

    pub fn failing(status: u16, message: &'static str) -> Arc<Self> {
        let vault = Self::with(&[]);
        *vault.failure.lock().unwrap() = Some((status, message));
        vault
    }

    pub fn requests(&self) -> Vec<String> {
        self.requests.lock().unwrap().clone()
    }

    fn answer(&self, request: &Request) -> (u16, String) {
        let path = request.url().path().to_owned();
        self.requests
            .lock()
            .unwrap()
            .push(format!("{} {path}", request.method().as_str()));
        if let Some((status, message)) = *self.failure.lock().unwrap() {
            return (status, error_body("Failure", message));
        }
        let segments: Vec<&str> = path.split('/').filter(|it| !it.is_empty()).collect();
        match (request.method(), segments.as_slice()) {
            (Method::Get, ["secrets"]) => (200, self.page(request)),
            (Method::Get, ["secrets", name]) => self.read(name),
            (Method::Put, ["secrets", name]) => self.write(name, request),
            _ => (400, error_body("BadRequest", "unexpected request")),
        }
    }

    fn read(&self, name: &str) -> (u16, String) {
        let secrets = self.secrets.lock().unwrap();
        let Some(secret) = secrets.get(name) else {
            return (404, error_body("SecretNotFound", "A secret was not found"));
        };
        (
            200,
            format!(
                r#"{{"value":"{}","id":"{VAULT_URL}/secrets/{name}/1"}}"#,
                secret.value
            ),
        )
    }

    fn write(&self, name: &str, request: &Request) -> (u16, String) {
        let Body::Bytes(body) = request.body() else {
            return (400, error_body("BadRequest", "no body"));
        };
        let document: serde_json::Value = serde_json::from_slice(body).expect("a JSON body");
        let secret = Secret {
            value: document["value"].as_str().expect("a value").to_owned(),
            enabled: true,
        };
        self.secrets.lock().unwrap().insert(name.to_owned(), secret);
        (200, format!(r#"{{"id":"{VAULT_URL}/secrets/{name}/2"}}"#))
    }

    fn page(&self, request: &Request) -> String {
        let skip: usize = request
            .url()
            .query_pairs()
            .find(|(key, _)| key == "skip")
            .map_or(0, |(_, value)| value.parse().expect("a number"));
        let secrets = self.secrets.lock().unwrap();
        let items: Vec<String> = secrets
            .iter()
            .skip(skip)
            .take(self.page_size)
            .map(|(name, secret)| {
                format!(
                    r#"{{"id":"{VAULT_URL}/secrets/{name}","attributes":{{"enabled":{}}}}}"#,
                    secret.enabled
                )
            })
            .collect();
        let next = skip + self.page_size;
        let link = Some(next)
            .filter(|it| *it < secrets.len())
            .map(|it| format!(r#","nextLink":"{VAULT_URL}/secrets?api-version=7.6&skip={it}""#))
            .unwrap_or_default();
        format!(r#"{{"value":[{}]{link}}}"#, items.join(","))
    }
}

impl FakeVault {
    /// A request without a token is challenged, as Key Vault does.
    fn respond(&self, request: &Request, headers: &mut Headers) -> (u16, String) {
        if request.headers().get_optional_str(&AUTHORIZATION).is_some() {
            return self.answer(request);
        }
        headers.insert(WWW_AUTHENTICATE, CHALLENGE);
        (401, String::new())
    }
}

fn error_body(code: &str, message: &str) -> String {
    format!(r#"{{"error":{{"code":"{code}","message":"{message}"}}}}"#)
}

#[async_trait]
impl HttpClient for FakeVault {
    async fn execute_request(&self, request: &Request) -> azure_core::Result<AsyncRawResponse> {
        let mut headers = Headers::new();
        let (status, body) = self.respond(request, &mut headers);
        Ok(AsyncRawResponse::from_bytes(
            StatusCode::from(status),
            headers,
            Bytes::from(body),
        ))
    }
}

#[derive(Debug)]
pub struct FakeCredential;

#[async_trait]
impl TokenCredential for FakeCredential {
    async fn get_token(
        &self,
        _scopes: &[&str],
        _options: Option<TokenRequestOptions<'_>>,
    ) -> azure_core::Result<AccessToken> {
        Ok(AccessToken::new(
            "fake-token",
            OffsetDateTime::now_utc() + Duration::hours(1),
        ))
    }
}
