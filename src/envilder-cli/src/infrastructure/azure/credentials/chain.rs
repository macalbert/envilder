use std::fmt::Debug;
use std::sync::OnceLock;

use async_trait::async_trait;
use azure_core::Error;
use azure_core::credentials::{AccessToken, TokenCredential, TokenRequestOptions};
use azure_core::error::ErrorKind;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum LinkFailure {
    Unavailable(String),
    Fatal(String),
    Skipped,
}

#[async_trait]
pub trait Link: Debug + Send + Sync {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure>;
}

/// The SDK caches tokens but not refusals: a first refusal is kept, or every secret would try
/// every link again. After a token, a failure can be passing and is not kept.
#[derive(Debug)]
pub struct CredentialChain {
    links: Vec<Box<dyn Link>>,
    first_refusal: OnceLock<Option<String>>,
}

impl CredentialChain {
    pub fn new(links: Vec<Box<dyn Link>>) -> Self {
        Self {
            links,
            first_refusal: OnceLock::new(),
        }
    }

    async fn first_token(&self, scopes: &[&str]) -> Result<AccessToken, String> {
        let mut reasons = Vec::new();
        for link in &self.links {
            match link.token(scopes).await {
                Ok(token) => return Ok(token),
                Err(LinkFailure::Fatal(message)) => return Err(message),
                Err(LinkFailure::Unavailable(message)) => {
                    reasons.push(format!("CredentialUnavailableError: {message}"));
                }
                Err(LinkFailure::Skipped) => {}
            }
        }
        if reasons.is_empty() {
            return Err("Failed to retrieve a valid token".to_owned());
        }
        Err(format!(
            "ChainedTokenCredential authentication failed.\n{}",
            reasons.join("\n")
        ))
    }
}

#[async_trait]
impl TokenCredential for CredentialChain {
    async fn get_token(
        &self,
        scopes: &[&str],
        _options: Option<TokenRequestOptions<'_>>,
    ) -> azure_core::Result<AccessToken> {
        if let Some(Some(message)) = self.first_refusal.get() {
            return Err(refused(message));
        }
        let answer = self.first_token(scopes).await;
        self.first_refusal
            .get_or_init(|| answer.as_ref().err().cloned());
        answer.map_err(|message| refused(&message))
    }
}

fn refused(message: &str) -> Error {
    Error::with_message(ErrorKind::Credential, message.to_owned())
}
