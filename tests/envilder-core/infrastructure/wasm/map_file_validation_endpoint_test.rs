#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::map_file_validation_endpoint::respond;
use serde_json::{Value, json};

fn respond_to(request: &Value) -> Value {
    serde_json::from_slice(&respond(request.to_string().as_bytes())).expect("a JSON response")
}

#[test]
fn Should_ReturnViolations_When_RequestCarriesEveryField() {
    // Arrange
    let request = json!({
        "mapPath": "envilder.json",
        "content": r#"{"$config": {"profile": "dev"}}"#,
        "overrides": { "provider": "azure", "vaultUrl": "https://my-vault.vault.azure.net" },
        "supportedProviders": ["aws", "azure"],
    });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(
        actual,
        json!({
            "violations": [{
                "key": "$config.profile",
                "message": "$config.profile is only supported with the aws provider (current provider: azure).",
            }],
        })
    );
}

#[test]
fn Should_ReturnError_When_RequestDoesNotFollowTheContract() {
    // Arrange
    let request = json!({ "content": "{}" });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(
        actual,
        json!({ "error": "Invalid validation request (Data error)" })
    );
}
