#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::map_file_update_endpoint::{
    respond_with_decision, respond_with_target,
};
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

fn decide(content: Value) -> Value {
    let request = json!({
        "existingContent": content,
        "key": "A",
        "secretPath": "/a",
        "target": { "provider": "aws" },
        "mapFile": "envilder.json",
    });
    read(&respond_with_decision(request.to_string().as_bytes()))
}

#[test]
fn Should_ReturnTheNewContent_When_FileDoesNotExist() {
    // Arrange
    let content = Value::Null;

    // Act
    let actual = decide(content);

    // Assert
    assert_eq!(
        actual,
        json!({ "kind": "create", "content": "{\n  \"A\": \"/a\"\n}\n" })
    );
}

#[test]
fn Should_ReturnTheFileTarget_When_FileTargetsAnotherStore() {
    // Arrange
    let content = json!(r#"{"$config":{"provider":"azure"}}"#);

    // Act
    let actual = decide(content);

    // Assert
    assert_eq!(
        actual,
        json!({ "kind": "targetMismatch", "fileTarget": { "provider": "azure" } })
    );
}

#[test]
fn Should_ReturnTheTarget_When_ConfigCanBeRead() {
    // Arrange
    let request = json!({ "vaultUrl": "https://ignored.vault.azure.net" });

    // Act
    let actual = read(&respond_with_target(request.to_string().as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "target": { "provider": "aws" } }));
}

#[test]
fn Should_ReturnTheProblem_When_ProviderIsNotText() {
    // Arrange
    let request = json!({ "provider": 1 });

    // Act
    let actual = read(&respond_with_target(request.to_string().as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "problem": "$config.provider must be a string, not a number." })
    );
}
