#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::env_file_update_endpoint::respond;

fn answer(request: &str) -> String {
    String::from_utf8(respond(request.as_bytes())).expect("UTF-8")
}

#[test]
fn Should_ReturnTheNewContent_When_TheFileCanBeUpdated() {
    // Arrange
    let request = r#"{"existingContent":"A=1\n","variables":[{"key":"A","value":"2"}]}"#;

    // Act
    let actual = answer(request);

    // Assert
    assert_eq!(actual, r#"{"content":"A=2\n"}"#);
}

#[test]
fn Should_CreateTheContent_When_ThereIsNoFile() {
    // Arrange
    let request = r#"{"existingContent":null,"variables":[{"key":"A","value":"\ud800"}]}"#;

    // Act
    let actual = answer(request);

    // Assert
    assert_eq!(actual, r#"{"content":"A=\ud800\n"}"#);
}

#[test]
fn Should_ReturnTheProblem_When_AValueCannotBeRepresented() {
    // Arrange
    let request = r#"{"existingContent":null,"variables":[{"key":"A","value":"'\"`\n"}]}"#;

    // Act
    let actual = answer(request);

    // Assert
    assert_eq!(
        actual,
        r#"{"problem":"Cannot represent the value for \"A\" in a dotenv-compatible format without data loss"}"#
    );
}

#[test]
fn Should_RejectTheRequestWithoutQuotingIt_When_AFieldIsMissing() {
    // Arrange
    let request = r#"{"variables":[{"key":"A","value":"fake-secret"}]}"#;

    // Act
    let actual = answer(request);

    // Assert
    assert_eq!(actual, r#"{"error":"Invalid core request (Data error)"}"#);
}
