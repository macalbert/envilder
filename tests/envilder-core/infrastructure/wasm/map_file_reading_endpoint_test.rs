#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::map_file_reading_endpoint::{
    respond_with_config, respond_with_mappings,
};
use serde_json::{Value, json};

fn request(content: &str) -> Vec<u8> {
    json!({ "content": content }).to_string().into_bytes()
}

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnConfigAndMappings_When_MapFileCanBeRead() {
    // Arrange
    let request = request(r#"{"$config":{"provider":"aws"},"A":"/a"}"#);

    // Act
    let actual = read(&respond_with_mappings(&request));

    // Assert
    assert_eq!(
        actual,
        json!({ "kind": "parsed", "config": { "provider": "aws" }, "mappings": { "A": "/a" } })
    );
}

#[test]
fn Should_KeepHalfASurrogatePairEscaped_When_AValueHoldsOne() {
    // Arrange
    let request = request(r#"{"A":"\ud800"}"#);

    // Act
    let actual = respond_with_mappings(&request);

    // Assert
    assert_eq!(
        String::from_utf8(actual).expect("UTF-8"),
        r#"{"kind":"parsed","config":{},"mappings":{"A":"\ud800"}}"#
    );
}

#[test]
fn Should_KeepTheNumber_When_ConfigHoldsOneTooLargeForADouble() {
    // Arrange
    let request = request(r#"{"$config":{"provider":-1e400}}"#);

    // Act
    let actual = respond_with_config(&request);

    // Assert
    assert_eq!(
        String::from_utf8(actual).expect("UTF-8"),
        r#"{"kind":"parsed","config":{"provider":-1e400}}"#
    );
}

#[test]
fn Should_ReturnTheViolation_When_ANameIsInvalid() {
    // Arrange
    let request = request(r#"{"A B":"/a"}"#);

    // Act
    let actual = read(&respond_with_mappings(&request));

    // Assert
    assert_eq!(actual["kind"], "invalidName");
}

#[test]
fn Should_ReturnOnlyTheConfig_When_ANameIsInvalid() {
    // Arrange
    let request = request(r#"{"$config":{"provider":"azure"},"A B":"/a"}"#);

    // Act
    let actual = read(&respond_with_config(&request));

    // Assert
    assert_eq!(
        actual,
        json!({ "kind": "parsed", "config": { "provider": "azure" } })
    );
}

#[test]
fn Should_ReturnInvalidJson_When_ContentIsNotJson() {
    // Arrange
    let request = request("{ not json");

    // Act
    let actual =
        [respond_with_config, respond_with_mappings].map(|respond| read(&respond(&request)));

    // Assert
    assert_eq!(
        actual,
        [
            json!({ "kind": "invalidJson" }),
            json!({ "kind": "invalidJson" })
        ]
    );
}
