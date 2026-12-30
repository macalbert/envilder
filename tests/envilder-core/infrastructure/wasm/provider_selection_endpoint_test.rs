#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::provider_selection_endpoint::respond;
use serde_json::{Value, json};

fn respond_to(request: &Value) -> Value {
    serde_json::from_slice(&respond(request.to_string().as_bytes())).expect("a JSON response")
}

#[test]
fn Should_OmitProblem_When_ProviderCanBeUsed() {
    // Arrange
    let request = json!({
        "provider": "azure",
        "vaultUrl": "https://my-vault.vault.azure.net",
        "supportedProviders": ["aws", "azure"],
    });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(actual, json!({ "provider": "azure" }));
}

#[test]
fn Should_ReturnUnsupportedProvider_When_ProviderIsUnknown() {
    // Arrange
    let request = json!({ "provider": "gcp", "supportedProviders": ["aws"] });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(
        actual,
        json!({
            "provider": "gcp",
            "problem": {
                "kind": "unsupportedProvider",
                "message": "Unsupported provider: gcp. Supported providers: aws",
            },
        })
    );
}

#[test]
fn Should_ReturnMissingField_When_AzureHasNoVaultUrl() {
    // Arrange
    let request = json!({ "provider": "azure", "supportedProviders": ["azure"] });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(actual["problem"]["kind"], "missingField");
}
