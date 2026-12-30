#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::github_actions_endpoint::{
    respond_with_log_line, respond_with_mask_command,
};
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnTheCommand_When_AValueIsMasked() {
    // Arrange
    let request = json!({ "value": "a%b" }).to_string();

    // Act
    let actual = read(&respond_with_mask_command(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "command": "::add-mask::a%25b" }));
}

#[test]
fn Should_ReturnAnInertLine_When_MessageLooksLikeACommand() {
    // Arrange
    let request = json!({ "message": "::x::" }).to_string();

    // Act
    let actual = read(&respond_with_log_line(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "line": "\\::x::" }));
}
