#![allow(non_snake_case)]

use envilder_core::domain::secret_existence::{SecretExistenceStatus, summarize_failures};

#[test]
fn Should_CountFailuresByStatus_When_SomeChecksFail() {
    // Arrange
    let statuses = [
        SecretExistenceStatus::Exists,
        SecretExistenceStatus::Missing,
        SecretExistenceStatus::ProviderError,
        SecretExistenceStatus::Missing,
        SecretExistenceStatus::AccessDenied,
        SecretExistenceStatus::AuthenticationFailed,
    ];

    // Act
    let actual = summarize_failures(&statuses);

    // Assert
    assert_eq!(
        actual,
        "2 missing, 1 access denied, 1 authentication failed, 1 provider error"
    );
}

#[test]
fn Should_ReturnEmptySummary_When_EverySecretExists() {
    // Arrange
    let statuses = [SecretExistenceStatus::Exists; 2];

    // Act
    let actual = summarize_failures(&statuses);

    // Assert
    assert_eq!(actual, "");
}

#[test]
fn Should_DescribeStatusWithSpaces_When_StatusHasSeveralWords() {
    // Act
    let actual = SecretExistenceStatus::AuthenticationFailed.description();

    // Assert
    assert_eq!(actual, "authentication failed");
}
