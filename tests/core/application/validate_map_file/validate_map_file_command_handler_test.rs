#![allow(non_snake_case)]

#[path = "../../support/in_memory_files.rs"]
mod in_memory_files;

use envilder_core::application::validate_map_file::validate_map_file_command::ValidateMapFileCommand;
use envilder_core::application::validate_map_file::validate_map_file_command_handler::ValidateMapFileCommandHandler;
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_validator::{
    MapFileValidationContext, MapFileViolation, ProviderOverrides,
};
use in_memory_files::InMemoryFiles;

const MAP_PATH: &str = "config/envilder.json";
const SECRET_LOOKING_VALUE: &str = "fake-secret-value-4Kd8Np3Xs6Vb";

fn command_for(content: &str) -> ValidateMapFileCommand {
    ValidateMapFileCommand {
        map_path: MAP_PATH.to_owned(),
        content: content.to_owned(),
        context: MapFileValidationContext {
            supported_providers: vec!["aws".to_owned(), "azure".to_owned()],
            ..Default::default()
        },
    }
}

#[test]
fn Should_ReturnNoViolation_When_MapFileIsValid() {
    // Arrange
    let command = command_for(r#"{"$config": {"provider": "aws"}, "DB_URL": "/app/db"}"#);

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(actual, []);
}

#[test]
fn Should_ReportFileAndLocation_When_ContentIsNotValidJson() {
    // Arrange
    let command = command_for("{\n  \"DB_URL\": \"/app/db\"\n  \"API_KEY\": \"/app/key\"\n}");

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(
        actual,
        [MapFileViolation::new(
            "(root)",
            "Invalid JSON in parameter map file: config/envilder.json (line 3, column 3)"
        )]
    );
}

#[test]
fn Should_CountCharacters_When_NonAsciiTextComesBeforeTheError() {
    // Arrange
    let command = command_for(r#"{"A": "/contrasenyà" "B": "/b"}"#);

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(
        actual[0].message,
        "Invalid JSON in parameter map file: config/envilder.json (line 1, column 22)"
    );
}

#[test]
fn Should_PointAtTheEndOfTheLine_When_TextIsNotClosed() {
    // Arrange
    let command = command_for("{\n  \"DB_URL\": \"/app/db\n}");

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(
        actual[0].message,
        "Invalid JSON in parameter map file: config/envilder.json (line 2, column 21)"
    );
}

#[test]
fn Should_PointAtTheEndOfTheFile_When_FileEndsTooEarly() {
    // Arrange
    let command = command_for("{\n  \"DB_URL\": \"/app/db\"");

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(
        actual[0].message,
        "Invalid JSON in parameter map file: config/envilder.json (line 2, column 22)"
    );
}

#[test]
fn Should_OmitLocation_When_FileIsEmpty() {
    // Arrange
    let command = command_for("");

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert_eq!(
        actual[0].message,
        "Invalid JSON in parameter map file: config/envilder.json"
    );
}

#[test]
fn Should_NotQuoteFileContent_When_ParseErrorIsReported() {
    // Arrange
    let command = command_for(&format!(r#"{{"DB_URL": {SECRET_LOOKING_VALUE}}}"#));

    // Act
    let actual = ValidateMapFileCommandHandler.handle(&command);

    // Assert
    assert!(!format!("{actual:?}").contains(SECRET_LOOKING_VALUE));
}

#[test]
fn Should_FailToRead_When_TheMapFileDoesNotExist() {
    // Arrange
    let map_files = InMemoryFiles::default();

    // Act
    let actual = ValidateMapFileCommandHandler.handle_file(
        &map_files,
        "absent.json",
        ProviderOverrides::default(),
    );

    // Assert
    assert_eq!(
        actual,
        Err(EnvilderError::EnvironmentFile(
            "Failed to read map file: absent.json".to_owned()
        ))
    );
}
