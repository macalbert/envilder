#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::secret_push_endpoint::respond;
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnThePlanWithoutValues_When_VariablesAgree() {
    // Arrange
    let request = json!({ "variables": [
        { "name": "A", "path": "/p", "value": "fake" },
        { "name": "B", "path": "/p", "value": "fake" },
        { "name": "C", "path": "/c" }
    ] })
    .to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({
            "warnings": ["Warning: Environment variable C not found in environment file"],
            "secrets": [{ "path": "/p", "variables": ["A", "B"] }]
        })
    );
}

#[test]
fn Should_ReturnTheConflict_When_ValuesDiffer() {
    // Arrange
    let request = json!({ "variables": [
        { "name": "A", "path": "/p", "value": "one" },
        { "name": "B", "path": "/p", "value": "two" }
    ] })
    .to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({
            "warnings": [],
            "conflict": "Conflicting values for secret path '**': 'A' has value '***' but 'B' has value '***'",
            "secrets": []
        })
    );
}
