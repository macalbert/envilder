#![allow(non_snake_case)]

use envilder_core::domain::provider_configuration::{
    ProviderProblem, ProviderSelection, select_provider,
};

const VAULT_URL: &str = "https://my-vault.vault.azure.net";

fn supported_providers() -> Vec<String> {
    vec!["aws".to_owned(), "azure".to_owned()]
}

#[test]
fn Should_SelectAws_When_NoProviderIsGiven() {
    // Arrange
    let requested = [None, Some("")];

    // Act
    let actual = requested.map(|it| select_provider(it, None, &supported_providers()));

    // Assert
    let expected = || ProviderSelection {
        provider: "aws".to_owned(),
        problem: None,
    };
    assert_eq!(actual, [expected(), expected()]);
}

#[test]
fn Should_IgnoreCase_When_ProviderIsSupported() {
    // Arrange
    let requested = Some("Azure");

    // Act
    let actual = select_provider(requested, Some(VAULT_URL), &supported_providers());

    // Assert
    assert_eq!(
        actual,
        ProviderSelection {
            provider: "azure".to_owned(),
            problem: None,
        }
    );
}

#[test]
fn Should_ReportProviderAsWritten_When_ItIsNotSupported() {
    // Arrange
    let requested = Some("GCP");

    // Act
    let actual = select_provider(requested, None, &supported_providers());

    // Assert
    assert_eq!(
        actual,
        ProviderSelection {
            provider: "gcp".to_owned(),
            problem: Some(ProviderProblem::Unsupported(
                "Unsupported provider: GCP. Supported providers: aws, azure".to_owned()
            )),
        }
    );
}

#[test]
fn Should_ReportMissingField_When_AzureHasNoVaultUrl() {
    // Arrange
    let vault_urls = [None, Some("")];

    // Act
    let actual = vault_urls.map(|it| select_provider(Some("azure"), it, &supported_providers()));

    // Assert
    let expected = || {
        ProviderSelection {
        provider: "azure".to_owned(),
        problem: Some(ProviderProblem::MissingField(
            "vaultUrl is required when using Azure provider. Set it in $config.vaultUrl in your map file or via --vault-url flag.".to_owned()
        )),
    }
    };
    assert_eq!(actual, [expected(), expected()]);
}
