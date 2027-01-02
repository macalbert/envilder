#![allow(non_snake_case)]

#[path = "../../../support/fake_token_endpoint.rs"]
mod fake_token_endpoint;

use std::collections::HashMap;
use std::sync::Arc;

use envilder_core::infrastructure::azure::credentials::chain::{Link, LinkFailure};
use envilder_core::infrastructure::azure::credentials::workload_identity::WorkloadIdentityLink;
use fake_token_endpoint::FakeTokenEndpoint;

const SCOPE: &str = "https://vault.azure.net/.default";

fn run<T>(future: impl std::future::Future<Output = T>) -> T {
    tokio::runtime::Builder::new_current_thread()
        .enable_all()
        .build()
        .expect("a runtime")
        .block_on(future)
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
