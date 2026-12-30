use std::sync::Arc;

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, TokenCredential};
use azure_core::http::{ClientOptions, HttpClient, Transport};
use azure_identity::{WorkloadIdentityCredential, WorkloadIdentityCredentialOptions};

use super::chain::{Link, LinkFailure};
use super::failure_detail::failure_detail;

/// `WorkloadIdentityCredential`: a federated token file, as on Kubernetes.
#[derive(Debug)]
pub struct WorkloadIdentityLink(Option<Arc<dyn TokenCredential>>);

impl WorkloadIdentityLink {
    pub fn new(environment: impl Fn(&str) -> Option<String>, http: Arc<dyn HttpClient>) -> Self {
        Self(configure(&environment, http))
    }
}

fn configure(
    environment: &impl Fn(&str) -> Option<String>,
    http: Arc<dyn HttpClient>,
) -> Option<Arc<dyn TokenCredential>> {
    let mut options = WorkloadIdentityCredentialOptions {
        token_file_path: Some(environment("AZURE_FEDERATED_TOKEN_FILE")?.into()),
        client_id: Some(environment("AZURE_CLIENT_ID")?),
        tenant_id: Some(environment("AZURE_TENANT_ID")?),
        ..WorkloadIdentityCredentialOptions::default()
    };
    options.credential_options.client_options = ClientOptions {
        transport: Some(Transport::new(http)),
        ..ClientOptions::default()
    };
    let credential: Arc<dyn TokenCredential> =
        WorkloadIdentityCredential::new(Some(options)).ok()?;
    Some(credential)
}

#[async_trait]
impl Link for WorkloadIdentityLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let Some(credential) = &self.0 else {
            return Err(LinkFailure::Skipped);
        };
        credential.get_token(scopes, None).await.map_err(|error| {
            LinkFailure::Fatal(format!(
                "WorkloadIdentityCredential authentication failed. {}",
                failure_detail(&error)
            ))
        })
    }
}
