#![allow(non_snake_case)]

use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_path::resolve_map_file_path;

#[test]
fn Should_TrimThePath_When_OneIsGiven() {
    // Arrange
    let given = Some(" \u{feff}config/envilder.json\t");

    // Act
    let actual = resolve_map_file_path(given, |_| false);

    // Assert
    assert_eq!(actual, Ok("config/envilder.json".to_owned()));
}

#[test]
fn Should_RejectThePath_When_ItIsBlank() {
    // Arrange
    let given = Some("  ");

    // Act
    let actual = resolve_map_file_path(given, |_| true);

    // Assert
    assert_eq!(
        actual,
        Err(EnvilderError::InvalidArgument(
            "Invalid --map value: path must not be empty.".to_owned()
        ))
    );
}

#[test]
fn Should_UseTheDefaultMapFile_When_ItExists() {
    // Arrange
    let exists = |path: &str| path == "envilder.json";

    // Act
    let actual = resolve_map_file_path(None, exists);

    // Assert
    assert_eq!(actual, Ok("envilder.json".to_owned()));
}
