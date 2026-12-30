#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::secret_existence_endpoint::respond;
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_DescribeAndSummarize_When_StatusesAreSent() {
    // Arrange
    let request = json!({ "statuses": ["exists", "access_denied"] }).to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "descriptions": ["exists", "access denied"], "summary": "1 access denied" })
    );
}
