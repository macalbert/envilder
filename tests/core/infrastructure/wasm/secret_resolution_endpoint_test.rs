#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::secret_resolution_endpoint::respond;
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_DescribeTheSecret_When_ItWasNotFound() {
    // Arrange
    let request = json!({ "path": "/app/key", "reason": "not-found" }).to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "maskedPath": "*****key", "failureReason": "not found", "skippedNote": "secret not found (path: *****key) \u{2014} skipped" })
    );
}
