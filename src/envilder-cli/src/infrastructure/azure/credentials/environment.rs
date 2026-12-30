use std::sync::Arc;

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, Secret, TokenCredential};
use azure_core::http::{ClientOptions, HttpClient, Transport};
use azure_identity::{
    ClientAssertionCredential, ClientAssertionCredentialOptions, ClientSecretCredential,
    ClientSecretCredentialOptions,
};

use super::chain::{Link, LinkFailure};
use super::client_certificate::{CertificateAssertion, CertificateChain};
use super::failure_detail::failure_detail;

const TROUBLESHOOT: &str = "To troubleshoot, visit \
     https://aka.ms/azsdk/js/identity/environmentcredential/troubleshoot.";
const DEFAULT_AUTHORITY: &str = "https://login.microsoftonline.com";

#[derive(Debug)]
enum Configured {
    Credential(Arc<dyn TokenCredential>),
    Refused(LinkFailure),
}

/// `EnvironmentCredential`: a service principal with a secret or a certificate.
#[derive(Debug)]
pub struct EnvironmentLink(Configured);

impl EnvironmentLink {
    pub fn new(environment: impl Fn(&str) -> Option<String>, http: Arc<dyn HttpClient>) -> Self {
        let configured = match configure(&environment, http) {
            Ok(credential) => Configured::Credential(credential),
            Err(failure) => Configured::Refused(failure),
        };
        Self(configured)
    }
}

#[async_trait]
impl Link for EnvironmentLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let credential = match &self.0 {
            Configured::Credential(credential) => credential,
            Configured::Refused(failure) => return Err(failure.clone()),
        };
        credential
            .get_token(scopes, None)
            .await
            .map_err(|error| refused(&failure_detail(&error)))
    }
}

fn refused(detail: &str) -> LinkFailure {
    LinkFailure::Fatal(format!(
        "EnvironmentCredential authentication failed. {TROUBLESHOOT}\nMore details:\n{detail}"
    ))
}

fn unavailable(reason: &str) -> LinkFailure {
    LinkFailure::Unavailable(format!(
        "EnvironmentCredential is unavailable. {reason} {TROUBLESHOOT}"
    ))
}

fn configure(
    environment: &impl Fn(&str) -> Option<String>,
    http: Arc<dyn HttpClient>,
) -> Result<Arc<dyn TokenCredential>, LinkFailure> {
    let missing = || unavailable("No underlying credential could be used.");
    let (Some(tenant), Some(client)) = (
        environment("AZURE_TENANT_ID"),
        environment("AZURE_CLIENT_ID"),
    ) else {
        return Err(missing());
    };
    let client_options = ClientOptions {
        transport: Some(Transport::new(http)),
        ..ClientOptions::default()
    };
    if let Some(secret) = environment("AZURE_CLIENT_SECRET") {
        let options = ClientSecretCredentialOptions { client_options };
        let credential: Arc<dyn TokenCredential> =
            ClientSecretCredential::new(&tenant, client, Secret::new(secret), Some(options))
                .map_err(|error| unavailable(&failure_detail(&error)))?;
        return Ok(credential);
    }
    let Some(path) = environment("AZURE_CLIENT_CERTIFICATE_PATH") else {
        if environment("AZURE_USERNAME").is_some() && environment("AZURE_PASSWORD").is_some() {
            return Err(unavailable(
                "Username and password sign-in is not supported by the native CLI.",
            ));
        }
        return Err(missing());
    };
    if environment("AZURE_CLIENT_CERTIFICATE_PASSWORD").is_some() {
        return Err(refused(
            "Encrypted certificate keys are not supported by the native CLI.",
        ));
    }
    let authority =
        environment("AZURE_AUTHORITY_HOST").unwrap_or_else(|| DEFAULT_AUTHORITY.to_owned());
    let audience = format!(
        "{}/{tenant}/oauth2/v2.0/token",
        authority.trim_end_matches('/')
    );
    let chain = CertificateChain::of(environment("AZURE_CLIENT_SEND_CERTIFICATE_CHAIN"));
    let assertion = CertificateAssertion::load(&path, chain, &client, audience)
        .map_err(|error| refused(&error))?;
    let options = ClientAssertionCredentialOptions { client_options };
    let credential: Arc<dyn TokenCredential> =
        ClientAssertionCredential::new(tenant, client, assertion, Some(options))
            .map_err(|error| unavailable(&failure_detail(&error)))?;
    Ok(credential)
}
