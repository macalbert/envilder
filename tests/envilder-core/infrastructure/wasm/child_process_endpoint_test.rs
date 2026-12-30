#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::child_process_endpoint::{
    respond_with_case_collisions, respond_with_exit_code, respond_with_overridden_variables,
    respond_with_unsettable_value,
};
use serde_json::{Value, json};

fn read(response: &[u8]) -> Value {
    serde_json::from_slice(response).expect("a JSON response")
}

#[test]
fn Should_ReturnTheOverriddenNames_When_PlatformIsWindows() {
    // Arrange
    let request = json!({ "inheritedNames": ["Path", "HOME"], "resolvedNames": ["PATH"], "platform": "win32" }).to_string();

    // Act
    let actual = read(&respond_with_overridden_variables(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "overridden": ["Path"] }));
}

#[test]
fn Should_ReturnTheProblem_When_NamesCollide() {
    // Arrange
    let request = json!({ "names": ["a", "A"], "platform": "win32" }).to_string();

    // Act
    let actual = read(&respond_with_case_collisions(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "problem": "Map file declares variables that differ only by case (a, A); Windows treats them as the same variable." })
    );
}

#[test]
fn Should_ReturnNoProblem_When_NamesDoNotCollide() {
    // Arrange
    let request = json!({ "names": ["a", "b"], "platform": "win32" }).to_string();

    // Act
    let actual = read(&respond_with_case_collisions(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({}));
}

#[test]
fn Should_ReturnTheProblem_When_AValueHoldsANulByte() {
    // Arrange
    let request = json!({ "variables": [{ "name": "A", "value": "\0" }] }).to_string();

    // Act
    let actual = read(&respond_with_unsettable_value(request.as_bytes()));

    // Assert
    assert_eq!(
        actual,
        json!({ "problem": "Secret for A contains a NUL byte and cannot be passed as an environment variable." })
    );
}

#[test]
fn Should_ReturnTheExitCode_When_ASignalKilledTheChild() {
    // Arrange
    let request = json!({ "code": null, "signalNumber": 15 }).to_string();

    // Act
    let actual = read(&respond_with_exit_code(request.as_bytes()));

    // Assert
    assert_eq!(actual, json!({ "exitCode": 143 }));
}
