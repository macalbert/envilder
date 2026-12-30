use std::net::{Ipv4Addr, SocketAddr};
use std::sync::Arc;
use std::time::Duration;

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, TokenCredential};
use azure_core::http::{ClientOptions, HttpClient, Transport};
use azure_identity::{ManagedIdentityCredential, ManagedIdentityCredentialOptions, UserAssignedId};
use tokio::net::TcpStream;

use super::chain::{Link, LinkFailure};
use super::failure_detail::failure_detail;
use super::selection::Probe;

const METADATA_SERVICE: (Ipv4Addr, u16) = (Ipv4Addr::new(169, 254, 169, 254), 80);
const PROBE_TIMEOUT: Duration = Duration::from_secs(1);

/// `ManagedIdentityCredential` of App Service or of the metadata service.
#[derive(Debug)]
pub struct ManagedIdentityLink {
    credential: Result<Arc<dyn TokenCredential>, String>,
    probe: Probe,
}

impl ManagedIdentityLink {
    pub fn new(
        environment: impl Fn(&str) -> Option<String>,
        http: Arc<dyn HttpClient>,
        probe: Probe,
    ) -> Self {
        let has_endpoint = ["IDENTITY_ENDPOINT", "MSI_ENDPOINT"]
            .iter()
            .any(|name| environment(name).is_some());
        let probe = if has_endpoint { Probe::Skipped } else { probe };
        let options = ManagedIdentityCredentialOptions {
            user_assigned_id: environment("AZURE_CLIENT_ID").map(UserAssignedId::ClientId),
            client_options: ClientOptions {
                transport: Some(Transport::new(http)),
                ..ClientOptions::default()
            },
        };
        let credential = ManagedIdentityCredential::new(Some(options))
            .map(|it| it as Arc<dyn TokenCredential>)
            .map_err(|error| failure_detail(&error));
        Self { credential, probe }
    }
}

#[async_trait]
impl Link for ManagedIdentityLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        if self.probe == Probe::First && !is_reachable().await {
            return Err(unavailable(
                "Attempted to use the IMDS endpoint, but it is not available.",
            ));
        }
        let credential = self.credential.as_ref().map_err(|it| unavailable(it))?;
        credential
            .get_token(scopes, None)
            .await
            .map_err(|error| unavailable(&failure_detail(&error)))
    }
}

fn unavailable(reason: &str) -> LinkFailure {
    LinkFailure::Unavailable(format!(
        "ManagedIdentityCredential: Authentication failed. Message {reason}"
    ))
}

/// The SDK retries for over a minute where there is no metadata service.
async fn is_reachable() -> bool {
    let connected = TcpStream::connect(SocketAddr::from(METADATA_SERVICE));
    matches!(
        tokio::time::timeout(PROBE_TIMEOUT, connected).await,
        Ok(Ok(_))
    )
}
