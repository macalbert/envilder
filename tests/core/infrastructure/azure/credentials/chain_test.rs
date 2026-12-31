#![allow(non_snake_case)]

use std::sync::Mutex;

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, TokenCredential};
use azure_core::time::{Duration, OffsetDateTime};
use envilder_core::infrastructure::azure::credentials::chain::{
    CredentialChain, Link, LinkFailure,
};

const SCOPE: &str = "https://vault.azure.net/.default";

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
