#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::validation_report_endpoint::respond;
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnTheReport_When_ResultsAreSent() {
    // Arrange
    let request = json!({
        "offline": false,
        "keys": { "provider": "azure", "checks": [{ "variable": "A", "path": "a", "status": "exists" }] },
        "envFile": { "path": ".env", "comparison": {
            "present": ["A"], "missing": [], "undeclared": [], "duplicates": []
        } },
        "values": [{ "variable": "A", "path": "a", "status": "unreadable", "reason": "no" }]
    }).to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "report": {
            "valid": false,
            "offline": false,
            "keys": [{ "name": "A", "provider": "azure", "path": "a", "status": "exists" }],
            "envFile": {
                "path": ".env",
                "valid": false,
                "keys": [{ "name": "A", "status": "present", "value": "unreadable", "reason": "no" }],
                "duplicates": [],
                "undeclared": []
            }
        } })
    );
}

#[test]
fn Should_NotAnswerAsAFailedCall_When_TheRunStoppedWithAnError() {
    // Arrange
    let request = json!({ "offline": true, "error": "expired" }).to_string();

    // Act
    let actual = read(&respond(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "report": { "valid": false, "offline": true, "error": { "message": "expired" } } })
    );
}
