#![allow(non_snake_case)]

#[path = "../../support/fake_token_endpoint.rs"]
mod fake_token_endpoint;

use std::collections::HashMap;
use std::sync::{Arc, Mutex};

use async_trait::async_trait;
use aws_lc_rs::encoding::AsDer;
use aws_lc_rs::rsa::{KeySize, PrivateDecryptingKey};
use aws_lc_rs::signature::{KeyPair, RSA_PSS_2048_8192_SHA256, RsaKeyPair, UnparsedPublicKey};
use azure_core::credentials::{AccessToken, TokenCredential};
use azure_core::time::{Duration, OffsetDateTime};
use base64::Engine;
use base64::prelude::{BASE64_STANDARD, BASE64_URL_SAFE_NO_PAD};
use envilder_cli::infrastructure::azure::credentials::chain::{CredentialChain, Link, LinkFailure};
use envilder_cli::infrastructure::azure::credentials::challenge_tenant::tenant_of_challenge;
use envilder_cli::infrastructure::azure::credentials::environment::EnvironmentLink;
use envilder_cli::infrastructure::azure::credentials::powershell::{
    explain_powershell_failure, read_token,
};
use envilder_cli::infrastructure::azure::credentials::selection::{
    Probe, Source, selected_sources,
};
use envilder_cli::infrastructure::azure::credentials::workload_identity::WorkloadIdentityLink;
use fake_token_endpoint::FakeTokenEndpoint;

const SCOPE: &str = "https://vault.azure.net/.default";
const UNAVAILABLE: &str = "EnvironmentCredential is unavailable. No underlying credential could \
     be used. To troubleshoot, visit \
     https://aka.ms/azsdk/js/identity/environmentcredential/troubleshoot.";

#[derive(Debug, Clone)]
struct FixedLink(Result<&'static str, LinkFailure>);

#[async_trait]
impl Link for FixedLink {
    async fn token(&self, _scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        self.0
            .clone()
            .map(|token| AccessToken::new(token, OffsetDateTime::now_utc() + Duration::hours(1)))
    }
}

fn run<T>(future: impl std::future::Future<Output = T>) -> T {
    tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .expect("a runtime")
        .block_on(future)
}

fn chain_token(links: Vec<FixedLink>) -> Result<String, String> {
    let links: Vec<Box<dyn Link>> = links
        .into_iter()
        .map(|it| Box::new(it) as Box<dyn Link>)
        .collect();
    let sut = CredentialChain::new(links);
    run(sut.get_token(&[SCOPE], None))
        .map(|token| token.token.secret().to_owned())
        .map_err(|error| error.to_string())
}

fn unavailable(message: &str) -> FixedLink {
    FixedLink(Err(LinkFailure::Unavailable(message.to_owned())))
}

#[test]
fn Should_UseTheNextCredential_When_OneIsUnavailable() {
    // Arrange
    let links = vec![unavailable("first"), FixedLink(Ok("fake-token"))];

    // Act
    let actual = chain_token(links);

    // Assert
    assert_eq!(actual, Ok("fake-token".to_owned()));
}

#[test]
fn Should_Stop_When_AConfiguredCredentialFails() {
    // Arrange
    let failed = FixedLink(Err(LinkFailure::Fatal("bad secret".to_owned())));

    // Act
    let actual = chain_token(vec![failed, FixedLink(Ok("fake-token"))]);

    // Assert
    assert_eq!(actual, Err("bad secret".to_owned()));
}

#[derive(Debug)]
struct ScriptedLink(Mutex<Vec<FixedLink>>);

#[async_trait]
impl Link for ScriptedLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let next = self.0.lock().unwrap().remove(0);
        next.token(scopes).await
    }
}

#[test]
fn Should_TryAgain_When_AFailureFollowsAToken() {
    // Arrange
    let script = vec![
        FixedLink(Ok("first-token")),
        unavailable("offline"),
        FixedLink(Ok("second-token")),
    ];
    let sut = CredentialChain::new(vec![Box::new(ScriptedLink(Mutex::new(script)))]);

    // Act
    let actual = [(); 3].map(|()| {
        run(sut.get_token(&[SCOPE], None))
            .ok()
            .map(|token| token.token.secret().to_owned())
    });

    // Assert
    let expected = [Some("first-token"), None, Some("second-token")];
    assert_eq!(actual, expected.map(|it| it.map(str::to_owned)));
}

#[test]
fn Should_ListEveryReason_When_NoCredentialIsAvailable() {
    // Arrange
    let skipped = FixedLink(Err(LinkFailure::Skipped));

    // Act
    let actual = chain_token(vec![unavailable("first"), skipped, unavailable("second")]);

    // Assert
    let expected = "ChainedTokenCredential authentication failed.\n\
                    CredentialUnavailableError: first\n\
                    CredentialUnavailableError: second";
    assert_eq!(actual, Err(expected.to_owned()));
}

#[test]
fn Should_FollowTheNodeOrder_When_NoSettingIsGiven() {
    // Act
    let actual = selected_sources(None).unwrap();

    // Assert
    assert_eq!(
        actual,
        vec![
            Source::Environment,
            Source::WorkloadIdentity,
            Source::ManagedIdentity(Probe::First),
            Source::VisualStudioCode,
            Source::AzureCli,
            Source::AzurePowerShell,
            Source::AzureDeveloperCli,
        ]
    );
}

#[test]
fn Should_NarrowTheChain_When_AzureTokenCredentialsIsSet() {
    // Act
    let actual = ["prod", " AzureCliCredential ", "ManagedIdentityCredential"]
        .map(|it| selected_sources(Some(it)).unwrap());

    // Assert
    assert_eq!(
        actual,
        [
            vec![
                Source::Environment,
                Source::WorkloadIdentity,
                Source::ManagedIdentity(Probe::First),
            ],
            vec![Source::AzureCli],
            vec![Source::ManagedIdentity(Probe::Skipped)],
        ]
    );
}

#[test]
fn Should_Refuse_When_AzureTokenCredentialsIsUnknown() {
    // Act
    let actual = selected_sources(Some("Nope"));

    // Assert
    assert_eq!(
        actual.unwrap_err(),
        "Invalid value for AZURE_TOKEN_CREDENTIALS = Nope. Valid values are 'prod' or 'dev' or \
         any of these credentials - EnvironmentCredential, WorkloadIdentityCredential, \
         ManagedIdentityCredential, VisualStudioCodeCredential, AzureCliCredential, \
         AzurePowerShellCredential, AzureDeveloperCliCredential."
    );
}

fn environment_token(
    variables: &[(&str, &str)],
    endpoint: &Arc<FakeTokenEndpoint>,
) -> Result<String, LinkFailure> {
    let variables: HashMap<String, String> = variables
        .iter()
        .map(|(name, value)| ((*name).to_owned(), (*value).to_owned()))
        .collect();
    let sut = EnvironmentLink::new(|name| variables.get(name).cloned(), endpoint.clone());
    run(sut.token(&[SCOPE])).map(|token| token.token.secret().to_owned())
}

#[test]
fn Should_BeUnavailable_When_TheEnvironmentIsIncomplete() {
    // Arrange
    let endpoint = Arc::new(FakeTokenEndpoint::default());

    // Act
    let actual = environment_token(&[("AZURE_TENANT_ID", "fake-tenant")], &endpoint);

    // Assert
    assert_eq!(
        actual,
        Err(LinkFailure::Unavailable(UNAVAILABLE.to_owned()))
    );
}

#[test]
fn Should_SendTheClientSecret_When_TheEnvironmentHoldsOne() {
    // Arrange
    let endpoint = Arc::new(FakeTokenEndpoint::default());

    // Act
    let actual = environment_token(
        &[
            ("AZURE_TENANT_ID", "fake-tenant"),
            ("AZURE_CLIENT_ID", "fake-client"),
            ("AZURE_CLIENT_SECRET", "fake-secret"),
        ],
        &endpoint,
    );

    // Assert
    assert_eq!(actual, Ok("fake-token".to_owned()));
    assert!(endpoint.last_body().contains("client_secret=fake-secret"));
}

/// A throwaway key generated for the test.
fn write_certificate() -> (std::path::PathBuf, Vec<u8>) {
    let key = PrivateDecryptingKey::generate(KeySize::Rsa2048).expect("a key");
    let der = AsDer::as_der(&key).expect("PKCS#8");
    let public = RsaKeyPair::from_pkcs8(der.as_ref())
        .expect("a key pair")
        .public_key()
        .as_ref()
        .to_vec();
    let pem = format!(
        "-----BEGIN PRIVATE KEY-----\n{}\n-----END PRIVATE KEY-----\n\
         -----BEGIN CERTIFICATE-----\n{}\n-----END CERTIFICATE-----\n",
        BASE64_STANDARD.encode(der.as_ref()),
        BASE64_STANDARD.encode(b"fake certificate")
    );
    let path = std::env::temp_dir().join(format!("envilder-fake-{}.pem", std::process::id()));
    std::fs::write(&path, pem).expect("a writable temp folder");
    (path, public)
}

#[test]
fn Should_SendASignedAssertion_When_TheEnvironmentHoldsACertificate() {
    // Arrange
    let endpoint = Arc::new(FakeTokenEndpoint::default());
    let (path, public_key) = write_certificate();

    // Act
    let actual = environment_token(
        &[
            ("AZURE_TENANT_ID", "fake-tenant"),
            ("AZURE_CLIENT_ID", "fake-client"),
            ("AZURE_CLIENT_CERTIFICATE_PATH", path.to_str().unwrap()),
        ],
        &endpoint,
    );

    // Assert
    std::fs::remove_file(path).ok();
    assert_eq!(actual, Ok("fake-token".to_owned()));
    let body = endpoint.last_body();
    let assertion = body
        .split('&')
        .find_map(|it| it.strip_prefix("client_assertion="))
        .expect("an assertion");
    let (signed, signature) = assertion.rsplit_once('.').unwrap();
    let header = BASE64_URL_SAFE_NO_PAD
        .decode(signed.split('.').next().unwrap())
        .unwrap();
    let header = String::from_utf8(header).unwrap();
    assert!(header.contains(r#""alg":"PS256""#), "{header}");
    assert!(header.contains(r#""x5t#S256":"#), "{header}");
    UnparsedPublicKey::new(&RSA_PSS_2048_8192_SHA256, public_key)
        .verify(
            signed.as_bytes(),
            &BASE64_URL_SAFE_NO_PAD.decode(signature).unwrap(),
        )
        .expect("a valid signature");
}

#[test]
fn Should_Stop_When_TheCertificateCannotBeRead() {
    // Arrange
    let endpoint = Arc::new(FakeTokenEndpoint::default());

    // Act
    let actual = environment_token(
        &[
            ("AZURE_TENANT_ID", "fake-tenant"),
            ("AZURE_CLIENT_ID", "fake-client"),
            ("AZURE_CLIENT_CERTIFICATE_PATH", "/fake/missing.pem"),
        ],
        &endpoint,
    );

    // Assert
    let Err(LinkFailure::Fatal(message)) = actual else {
        panic!("{actual:?}");
    };
    assert!(message.starts_with("EnvironmentCredential authentication failed."));
    assert!(message.contains("/fake/missing.pem"));
}

#[test]
fn Should_UseTheNodeMessage_When_PowerShellIsNotSignedIn() {
    // Act
    let actual = [
        "Run Connect-AzAccount to login",
        "The specified module 'Az.Accounts' with version '2.2.0' was not loaded because no \
         valid module file was found in any module directory",
    ]
    .map(explain_powershell_failure);

    // Assert
    assert_eq!(
        actual[0],
        "Please run 'Connect-AzAccount' from PowerShell to authenticate before using this \
         credential."
    );
    assert!(actual[1].starts_with("The 'Az.Account' module >= 2.2.0 is not installed."));
}

const POWERSHELL_TOKEN: &str =
    r#"{ "ExpiresOn": "2099-01-01T00:00:00+00:00", "Token": "fake-token" }"#;

#[test]
fn Should_ReadTheToken_When_PowerShellAlsoWarns() {
    // Arrange
    let warned =
        format!("WARNING: {{ShowSecrets}} changes in a {{ later version.\n{POWERSHELL_TOKEN}\n");

    // Act
    let actual = [
        read_token(POWERSHELL_TOKEN, ""),
        read_token(&warned, ""),
        read_token(POWERSHELL_TOKEN, "WARNING: fake"),
    ]
    .map(|it| it.map(|token| token.token.secret().to_owned()));

    // Assert
    assert_eq!(actual, [(); 3].map(|()| Ok("fake-token".to_owned())));
}

#[test]
fn Should_ReportTheErrorOutput_When_PowerShellReturnsNoToken() {
    // Arrange
    let empty = r#"{ "ExpiresOn": null, "Token": null }"#;

    // Act
    let actual = [
        read_token(empty, "Run Connect-AzAccount to login"),
        read_token(empty, " "),
    ]
    .map(|it| it.map(|token| token.token.secret().to_owned()));

    // Assert
    assert_eq!(
        actual,
        [
            Err("Run Connect-AzAccount to login".to_owned()),
            Err("PowerShell returned no access token".to_owned()),
        ]
    );
}

fn workload_token(variables: &[(&str, &str)]) -> Result<String, LinkFailure> {
    let variables: HashMap<&str, &str> = variables.iter().copied().collect();
    let sut = WorkloadIdentityLink::new(
        |name| variables.get(name).map(|it| (*it).to_owned()),
        Arc::new(FakeTokenEndpoint::default()),
    );
    run(sut.token(&[SCOPE])).map(|token| token.token.secret().to_owned())
}

#[test]
fn Should_NameTheTokenFile_When_ItCannotBeRead() {
    // Act
    let actual = workload_token(&[
        ("AZURE_TENANT_ID", "fake-tenant"),
        ("AZURE_CLIENT_ID", "fake-client"),
        ("AZURE_FEDERATED_TOKEN_FILE", "/fake/missing-token"),
    ]);

    // Assert
    let Err(LinkFailure::Unavailable(message)) = actual else {
        panic!("{actual:?}");
    };
    assert!(message.contains("/fake/missing-token"), "{message}");
}

#[test]
fn Should_BeSkipped_When_WorkloadIdentityIsNotConfigured() {
    // Act
    let actual = workload_token(&[("AZURE_TENANT_ID", "fake-tenant")]);

    // Assert
    assert_eq!(actual, Err(LinkFailure::Skipped));
}

#[test]
fn Should_TakeTheTenantOfTheChallenge_When_ItIsPlain() {
    // Act
    let actual = [
        r#"Bearer authorization="https://login.microsoftonline.com/fake-tenant", resource="x""#,
        r#"Bearer authorization="https://login.microsoftonline.com/a;rm", resource="x""#,
        "Bearer",
    ]
    .map(tenant_of_challenge);

    // Assert
    assert_eq!(actual, [Some("fake-tenant".to_owned()), None, None]);
}
