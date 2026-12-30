#![allow(non_snake_case)]

use envilder_core::infrastructure::wasm::env_file_reading_endpoint::respond;

#[test]
fn Should_ReturnEveryAssignment_When_EnvFileIsParsed() {
    // Arrange
    let request = br#"{"content":"A=1\nA='two'"}"#;

    // Act
    let actual = respond(request);

    // Assert
    assert_eq!(
        String::from_utf8(actual).expect("UTF-8"),
        r#"{"entries":[{"key":"A","value":"1"},{"key":"A","value":"two"}]}"#
    );
}

#[test]
fn Should_KeepHalfASurrogatePairEscaped_When_AValueHoldsOne() {
    // Arrange
    let request = br#"{"content":"A=\ud800"}"#;

    // Act
    let actual = respond(request);

    // Assert
    assert_eq!(
        String::from_utf8(actual).expect("UTF-8"),
        r#"{"entries":[{"key":"A","value":"\ud800"}]}"#
    );
}

#[test]
fn Should_RejectTheRequestWithoutQuotingIt_When_ContentIsMissing() {
    // Arrange
    let request = br#"{"other":"fake-secret"}"#;

    // Act
    let actual = respond(request);

    // Assert
    assert_eq!(
        String::from_utf8(actual).expect("UTF-8"),
        r#"{"error":"Invalid core request (Data error)"}"#
    );
}
