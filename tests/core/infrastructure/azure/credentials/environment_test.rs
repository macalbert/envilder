#![allow(non_snake_case)]

#[path = "../../../support/fake_token_endpoint.rs"]
mod fake_token_endpoint;

use std::collections::HashMap;
use std::sync::Arc;

use aws_lc_rs::encoding::AsDer;
use aws_lc_rs::rsa::{KeySize, PrivateDecryptingKey};
use aws_lc_rs::signature::{KeyPair, RSA_PSS_2048_8192_SHA256, RsaKeyPair, UnparsedPublicKey};
use base64::Engine;
use base64::prelude::{BASE64_STANDARD, BASE64_URL_SAFE_NO_PAD};
use envilder_core::infrastructure::azure::credentials::chain::{Link, LinkFailure};
use envilder_core::infrastructure::azure::credentials::environment::EnvironmentLink;
use fake_token_endpoint::FakeTokenEndpoint;

const SCOPE: &str = "https://vault.azure.net/.default";
const UNAVAILABLE: &str = "EnvironmentCredential is unavailable. No underlying credential could \
     be used. To troubleshoot, visit \
     https://aka.ms/azsdk/js/identity/environmentcredential/troubleshoot.";

fn run<T>(future: impl std::future::Future<Output = T>) -> T {
    tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .expect("a runtime")
        .block_on(future)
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
