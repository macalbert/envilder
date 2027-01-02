#![allow(non_snake_case)]

#[path = "../../support/fake_vault.rs"]
mod fake_vault;

use std::sync::Arc;
use std::sync::atomic::{AtomicUsize, Ordering};

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, TokenCredential, TokenRequestOptions};
use azure_core::error::ErrorKind;
use envilder_core::domain::ports::secret_provider::{ProviderError, SecretProvider};
use envilder_core::domain::secret_existence::SecretExistenceStatus;
use envilder_core::infrastructure::azure::azure_key_vault_secret_provider::AzureKeyVaultSecretProvider;
use envilder_core::infrastructure::azure::credentials::chain::{
    CredentialChain, Link, LinkFailure,
};
use fake_vault::{FakeCredential, FakeVault, VAULT_URL};

fn provider(vault: &Arc<FakeVault>) -> AzureKeyVaultSecretProvider {
    AzureKeyVaultSecretProvider::new(VAULT_URL, Arc::new(FakeCredential), vault.clone())
}

fn paths(names: &[&str]) -> Vec<String> {
    names.iter().map(|it| (*it).to_owned()).collect()
}

#[derive(Debug)]
struct NoCredential;

#[async_trait]
impl TokenCredential for NoCredential {
    async fn get_token(
        &self,
        _scopes: &[&str],
        _options: Option<TokenRequestOptions<'_>>,
    ) -> azure_core::Result<AccessToken> {
        Err(azure_core::Error::with_message(
            ErrorKind::Credential,
            "nobody is signed in",
        ))
    }
}

#[derive(Debug, Default)]
struct CountingLink(Arc<AtomicUsize>);

#[async_trait]
impl Link for CountingLink {
    async fn token(&self, _scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        self.0.fetch_add(1, Ordering::SeqCst);
        Err(LinkFailure::Unavailable("nobody is signed in".to_owned()))
    }
}

#[test]
fn Should_ReturnValuesAndNone_When_ReadingExistingAndMissingSecrets() {
    // Arrange
    let vault = FakeVault::with(&[("app-db-url", "fake-value", true)]);
    let sut = provider(&vault);

    // Act
    let actual = sut.get_secrets(&paths(&["/app/db-url", "missing"]));

    // Assert
    assert_eq!(actual, vec![Ok(Some("fake-value".to_owned())), Ok(None)]);
    assert!(
        vault
            .requests()
            .contains(&"GET /secrets/app-db-url/".to_owned())
    );
}

#[test]
fn Should_ReportTheServiceMessage_When_ReadingFails() {
    // Arrange
    let vault = FakeVault::failing(403, "Caller is not authorized");
    let sut = provider(&vault);

    // Act
    let actual = sut.get_secrets(&paths(&["a"]));

    // Assert
    assert_eq!(
        actual,
        vec![Err(ProviderError::Failed(
            "Caller is not authorized".to_owned()
        ))]
    );
}

#[test]
fn Should_SendTheNameAsOneSegment_When_ItHoldsReservedCharacters() {
    // Arrange
    let vault = FakeVault::with(&[]);
    let sut = provider(&vault);

    // Act
    let _ = sut.get_secrets(&paths(&["a b?c"]));

    // Assert
    assert!(
        vault
            .requests()
            .contains(&"GET /secrets/a%20b%3Fc/".to_owned()),
        "{:?}",
        vault.requests()
    );
}

#[test]
fn Should_StoreTheValue_When_Writing() {
    // Arrange
    let vault = FakeVault::with(&[]);
    let sut = provider(&vault);

    // Act
    let actual = sut.set_secrets(&[("/app/key".to_owned(), "fake-value".to_owned())]);

    // Assert
    assert_eq!(actual, vec![Ok(())]);
    assert_eq!(vault.secrets.lock().unwrap()["app-key"].value, "fake-value");
}

#[test]
fn Should_ReportTheServiceMessageAsItIs_When_WritingFails() {
    // Arrange
    let vault = FakeVault::failing(403, "Access denied");
    let sut = provider(&vault);

    // Act
    let actual = sut.set_secrets(&[("a".to_owned(), "fake-value".to_owned())]);

    // Assert
    assert_eq!(
        actual,
        vec![Err(ProviderError::Reported("Access denied".to_owned()))]
    );
}

#[test]
fn Should_RejectTheSecondName_When_TwoNamesCollideIgnoringCase() {
    // Arrange
    let vault = FakeVault::with(&[("app-key", "fake-value", true)]);
    let sut = provider(&vault);

    // Act
    let actual = sut.get_secrets(&paths(&["app/key", "App-Key", "app/key"]));

    // Assert
    let collision = "Secret name collision: 'App-Key' and 'app/key' both resolve to 'App-Key'. \
                     Use distinct Key Vault secret names in your map file when targeting Azure.";
    assert_eq!(actual[0], Ok(Some("fake-value".to_owned())));
    assert_eq!(actual[1], Err(ProviderError::Failed(collision.to_owned())));
    assert_eq!(actual[2], Ok(Some("fake-value".to_owned())));
}

#[test]
fn Should_RejectTheName_When_ItIsBlank() {
    // Arrange
    let vault = FakeVault::with(&[]);
    let sut = provider(&vault);

    // Act
    let actual = sut.set_secrets(&[("  ".to_owned(), "fake-value".to_owned())]);

    // Assert
    let message = "Invalid secret name: name cannot be empty or whitespace-only.";
    assert_eq!(
        actual,
        vec![Err(ProviderError::Reported(message.to_owned()))]
    );
    assert_eq!(vault.requests(), Vec::<String>::new());
}

#[test]
fn Should_MatchEveryPageIgnoringCase_When_CheckingSecrets() {
    // Arrange
    let vault = FakeVault::with(&[
        ("a-one", "fake", true),
        ("b-two", "fake", false),
        ("c-three", "fake", true),
    ]);
    let sut = provider(&vault);

    // Act
    let actual = sut
        .check_secrets_exist(&paths(&["A/One", "b-two", "c-three", "d"]))
        .unwrap();

    // Assert
    let status = |name: &str| actual[name].status;
    assert_eq!(status("A/One"), SecretExistenceStatus::Exists);
    assert_eq!(status("b-two"), SecretExistenceStatus::Missing);
    assert_eq!(status("c-three"), SecretExistenceStatus::Exists);
    assert_eq!(status("d"), SecretExistenceStatus::Missing);
    assert_eq!(vault.requests(), vec!["GET /secrets", "GET /secrets"]);
}

#[test]
fn Should_ReportAccessDenied_When_ListingIsForbidden() {
    // Arrange
    let vault = FakeVault::failing(403, "Caller is not authorized");
    let sut = provider(&vault);

    // Act
    let actual = sut.check_secrets_exist(&paths(&["a", " "])).unwrap();

    // Assert
    assert_eq!(actual["a"].status, SecretExistenceStatus::AccessDenied);
    assert_eq!(
        actual["a"].reason.as_deref(),
        Some("Pagination failed with unexpected statusCode 403")
    );
    assert_eq!(actual[" "].status, SecretExistenceStatus::ProviderError);
}

#[test]
fn Should_ReportAuthenticationFailed_When_NoCredentialIsAvailable() {
    // Arrange
    let vault = FakeVault::with(&[]);
    let sut = AzureKeyVaultSecretProvider::new(VAULT_URL, Arc::new(NoCredential), vault.clone());

    // Act
    let actual = sut.check_secrets_exist(&paths(&["a"])).unwrap();

    // Assert
    assert_eq!(
        actual["a"].status,
        SecretExistenceStatus::AuthenticationFailed
    );
    assert_eq!(actual["a"].reason.as_deref(), Some("nobody is signed in"));
}

#[test]
fn Should_AuthenticateOnce_When_EverySecretIsRefused() {
    // Arrange
    let attempts = Arc::new(AtomicUsize::new(0));
    let chain = CredentialChain::new(vec![Box::new(CountingLink(attempts.clone()))]);
    let vault = FakeVault::with(&[]);
    let sut = AzureKeyVaultSecretProvider::new(VAULT_URL, Arc::new(chain), vault.clone());

    // Act
    let actual = sut.get_secrets(&paths(&["a", "b", "c"]));

    // Assert
    let refused = ProviderError::Failed(
        "ChainedTokenCredential authentication failed.\n\
         CredentialUnavailableError: nobody is signed in"
            .to_owned(),
    );
    assert_eq!(actual, vec![Err(refused); 3]);
    assert_eq!(attempts.load(Ordering::SeqCst), 1);
}

#[test]
fn Should_NotRepeatTheVaultUrl_When_ItIsNotHttps() {
    // Arrange
    let vault = FakeVault::with(&[]);
    let urls = [
        "ftp://fake-user:fake-password@example.test?sig=fake-signature",
        "http://fake-user:fake-password@example.test",
        "fake-user:fake-password@example.test",
        "not a url",
    ];

    // Act
    let actual = urls.map(|url| {
        AzureKeyVaultSecretProvider::new(url, Arc::new(FakeCredential), vault.clone())
            .get_secrets(&paths(&["a"]))
    });

    // Assert
    let message = "Invalid vault URL: it must be an https address, such as \
                   https://my-vault.vault.azure.net.";
    for results in actual {
        assert_eq!(
            results,
            vec![Err(ProviderError::Failed(message.to_owned()))]
        );
    }
}
