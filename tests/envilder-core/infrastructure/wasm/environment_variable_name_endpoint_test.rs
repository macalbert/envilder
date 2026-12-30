#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::environment_variable_name_endpoint::respond;
use serde_json::{Value, json};

fn respond_to(request: &Value) -> Value {
    serde_json::from_slice(&respond(request.to_string().as_bytes())).expect("a JSON response")
}

#[test]
fn Should_OmitViolation_When_NameIsValid() {
    // Arrange
    let request = json!({ "name": "Database/Password" });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(actual, json!({}));
}

#[test]
fn Should_ReturnViolation_When_NameIsInvalid() {
    // Arrange
    let request = json!({ "name": " " });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(
        actual,
        json!({ "violation": "Environment variable name cannot be empty" })
    );
}

#[test]
fn Should_ReturnErrorWithoutQuotingRequest_When_RequestDoesNotFollowTheContract() {
    // Arrange
    let request = json!({ "name": 5 });

    // Act
    let actual = respond_to(&request);

    // Assert
    assert_eq!(
        actual,
        json!({ "error": "Invalid core request (Data error)" })
    );
}
