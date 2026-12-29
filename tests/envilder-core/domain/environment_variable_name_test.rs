#![allow(non_snake_case)]

use envilder_core::domain::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name, quote_name,
};

#[test]
fn Should_AcceptName_When_ItSurvivesAnEnvFileRoundTrip() {
    // Arrange
    let names = ["DB_URL", "db.url", "api-key", "Database/Password", "1"];

    // Act
    let actual = names.map(is_valid_environment_variable_name);

    // Assert
    assert_eq!(actual, [true; 5]);
}

#[test]
fn Should_RejectName_When_ItCannotBeReadBackFromAnEnvFile() {
    // Arrange
    let names = [
        "",
        "DB URL",
        "A=B",
        "A\nB",
        "A\u{2028}B",
        "CONTRASENYÀ",
        "__proto__",
    ];

    // Act
    let actual = names.map(is_valid_environment_variable_name);

    // Assert
    assert_eq!(actual, [false; 7]);
}

#[test]
fn Should_ReportEmptyName_When_NameIsOnlyWhitespace() {
    // Arrange
    let name = " \t\u{feff}";

    // Act
    let actual = invalid_environment_variable_name_message(name);

    // Assert
    assert_eq!(actual, "Environment variable name cannot be empty");
}

#[test]
fn Should_ExplainWhyNameIsLost_When_NameIsProto() {
    // Arrange
    let name = "__proto__";

    // Act
    let actual = invalid_environment_variable_name_message(name);

    // Assert
    assert_eq!(
        actual,
        "Unsupported environment variable name \"__proto__\": a .env parser cannot read this name back, so it would be written but never resolved"
    );
}

#[test]
fn Should_ListAllowedCharacters_When_NameHasOtherOnes() {
    // Arrange
    let name = "DB URL";

    // Act
    let actual = invalid_environment_variable_name_message(name);

    // Assert
    assert_eq!(
        actual,
        "Invalid environment variable name \"DB URL\": names may only contain letters, digits, underscore, dot, hyphen and slash, so that they can be read back from a .env file"
    );
}

#[test]
fn Should_EscapeLineTerminators_When_NameIsQuoted() {
    // Arrange
    let name = "A\r\n\u{2028}\u{2029}\"B";

    // Act
    let actual = quote_name(name);

    // Assert
    assert_eq!(actual, "\"A\\r\\n\\u2028\\u2029\\\"B\"");
}
