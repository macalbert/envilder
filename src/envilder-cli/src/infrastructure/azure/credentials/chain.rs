use std::fmt::Debug;

use async_trait::async_trait;
use azure_core::Error;
use azure_core::credentials::{AccessToken, TokenCredential, TokenRequestOptions};
use azure_core::error::ErrorKind;

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum LinkFailure {
    /// Says why, and the next credential is tried.
    Unavailable(String),
    /// A configured credential was refused: nothing else is tried.
    Fatal(String),
    /// Not configured, and not worth mentioning.
    Skipped,
}

/// One credential of the chain.
#[async_trait]
pub trait Link: Debug + Send + Sync {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure>;
}

#[derive(Debug)]
pub struct CredentialChain(Vec<Box<dyn Link>>);

impl CredentialChain {
    pub fn new(links: Vec<Box<dyn Link>>) -> Self {
        Self(links)
    }
}

#[async_trait]
impl TokenCredential for CredentialChain {
    async fn get_token(
        &self,
        scopes: &[&str],
        _options: Option<TokenRequestOptions<'_>>,
    ) -> azure_core::Result<AccessToken> {
        let mut reasons = Vec::new();
        for link in &self.0 {
            match link.token(scopes).await {
                Ok(token) => return Ok(token),
                Err(LinkFailure::Fatal(message)) => return Err(refused(message)),
                Err(LinkFailure::Unavailable(message)) => {
                    reasons.push(format!("CredentialUnavailableError: {message}"));
                }
                Err(LinkFailure::Skipped) => {}
            }
        }
        if reasons.is_empty() {
            return Err(refused("Failed to retrieve a valid token".to_owned()));
        }
        Err(refused(format!(
            "ChainedTokenCredential authentication failed.\n{}",
            reasons.join("\n")
        )))
    }
}

fn refused(message: String) -> Error {
    Error::with_message(ErrorKind::Credential, message)
}
