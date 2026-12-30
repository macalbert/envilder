//! The tenant the vault asks for, which `@azure/keyvault-secrets` hands to the
//! developer credentials and the Rust client does not.

use std::sync::{Arc, Mutex};

use async_trait::async_trait;
use azure_core::http::headers::WWW_AUTHENTICATE;
use azure_core::http::{AsyncRawResponse, HttpClient, Request, StatusCode};

#[derive(Debug, Clone, Default)]
pub struct ChallengeTenant(Arc<Mutex<Option<String>>>);

impl ChallengeTenant {
    pub fn get(&self) -> Option<String> {
        self.0.lock().ok()?.clone()
    }

    fn set(&self, tenant: String) {
        if let Ok(mut current) = self.0.lock() {
            *current = Some(tenant);
        }
    }
}

/// Only letters, digits, dots and dashes: the value reaches a command line.
pub fn tenant_of_challenge(challenge: &str) -> Option<String> {
    let (_, rest) = challenge.split_once("authorization=\"")?;
    let (authority, _) = rest.split_once('"')?;
    let (_, address) = authority.split_once("://")?;
    let tenant = address.split('/').nth(1)?;
    let plain = !tenant.is_empty()
        && tenant
            .chars()
            .all(|it| it.is_ascii_alphanumeric() || it == '-' || it == '.');
    plain.then(|| tenant.to_owned())
}

#[derive(Debug)]
pub struct TenantRecorder {
    inner: Arc<dyn HttpClient>,
    tenant: ChallengeTenant,
}

impl TenantRecorder {
    pub fn new(inner: Arc<dyn HttpClient>, tenant: ChallengeTenant) -> Self {
        Self { inner, tenant }
    }
}

#[async_trait]
impl HttpClient for TenantRecorder {
    async fn execute_request(&self, request: &Request) -> azure_core::Result<AsyncRawResponse> {
        let response = self.inner.execute_request(request).await?;
        if response.status() != StatusCode::Unauthorized {
            return Ok(response);
        }
        let found = response
            .headers()
            .get_optional_str(&WWW_AUTHENTICATE)
            .and_then(tenant_of_challenge);
        if let Some(tenant) = found {
            self.tenant.set(tenant);
        }
        Ok(response)
    }
}
