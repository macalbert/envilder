#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::env_file_comparison_endpoint::{
    respond_with_key_comparison, respond_with_key_summary, respond_with_value_checks,
    respond_with_value_summary,
};
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnTheComparison_When_KeysAreCompared() {
    // Arrange
    let request = json!({ "declared": ["A", "B"], "assigned": ["A", "A", "C"] }).to_string();

    // Act
    let actual = read(&respond_with_key_comparison(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({
            "present": ["A"],
            "missing": ["B"],
            "undeclared": ["C"],
            "duplicates": [{ "key": "A", "count": 2 }]
        })
    );
}

#[test]
fn Should_ReturnTheSummary_When_KeysFail() {
    // Arrange
    let request = json!({ "missing": 1, "duplicated": 0, "envFileName": ".env" }).to_string();

    // Act
    let actual = read(&respond_with_key_summary(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "summary": "1 missing from .env" }));
}

#[test]
fn Should_ReturnTheSummary_When_ValuesFail() {
    // Arrange
    let request = json!({ "statuses": ["matches", "differs", "unreadable"] }).to_string();

    // Act
    let actual = read(&respond_with_value_summary(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "summary": "1 differs, 1 unreadable" }));
}

#[test]
fn Should_ReturnOneCheckPerReadingWithoutValues_When_ValuesAreCompared() {
    // Arrange
    let request = json!({
        "entries": [{ "key": "A", "value": "fake-value" }],
        "readings": [
            { "variable": "A", "path": "/a", "remote": { "status": "read", "value": "fake-value" } },
            { "variable": "B", "path": "/b", "remote": { "status": "absent" } },
            { "variable": "C", "path": "/c", "remote": { "status": "failed", "reason": "denied" } }
        ]
    })
    .to_string();

    // Act
    let actual = read(&respond_with_value_checks(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "checks": [
            { "variable": "A", "path": "/a", "status": "matches" },
            { "variable": "B", "path": "/b", "status": "unreadable", "reason": "not found" },
            { "variable": "C", "path": "/c", "status": "unreadable", "reason": "denied" }
        ] })
    );
}

#[test]
fn Should_RejectTheRequest_When_AReadingHasNoStatus() {
    // Arrange
    let request = json!({
        "entries": [],
        "readings": [{ "variable": "A", "path": "/a", "remote": {} }]
    })
    .to_string();

    // Act
    let actual = read(&respond_with_value_checks(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "error": "Invalid core request (Data error)" })
    );
}
