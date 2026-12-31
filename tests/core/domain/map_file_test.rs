#![allow(non_snake_case)]

use envilder_core::domain::json_document::JsonValue;
use envilder_core::domain::map_file::{MapFileProblem, read_config, read_mappings};

fn parse(content: &str) -> JsonValue {
    JsonValue::parse(content).expect("a JSON document")
}

fn mappings_of(content: &str) -> Result<String, MapFileProblem> {
    read_mappings(&parse(content)).map(|mappings| mappings.to_compact_string())
}

#[test]
fn Should_SkipDollarKeysAndNonStringValues_When_ReadingMappings() {
    // Arrange
    let content = r#"{"$schema":"s","$config":{},"A":"/a","B":1,"C":{},"D":null,"E":"/e"}"#;

    // Act
    let actual = mappings_of(content);

    // Assert
    assert_eq!(actual, Ok(r#"{"A":"/a","E":"/e"}"#.to_owned()));
}

#[test]
fn Should_RejectName_When_ValueIsNotAString() {
    // Arrange
    let content = r#"{"SAFE=prefix":42}"#;

    // Act
    let actual = mappings_of(content);

    // Assert
    assert!(matches!(actual, Err(MapFileProblem::InvalidName(_))));
}

#[test]
fn Should_MapByPosition_When_DocumentIsAnArrayOrAString() {
    // Arrange
    let documents = [r#"["/a",2]"#, r#""ab""#, "3", "true"];

    // Act
    let actual = documents.map(mappings_of);

    // Assert
    assert_eq!(
        actual,
        [r#"{"0":"/a"}"#, r#"{"0":"a","1":"b"}"#, "{}", "{}"].map(|it| Ok(it.to_owned()))
    );
}

#[test]
fn Should_ReportInvalidJson_When_DocumentIsNull() {
    // Arrange
    let document = parse("null");

    // Act
    let actual = (read_mappings(&document).err(), read_config(&document).err());

    // Assert
    assert_eq!(
        actual,
        (
            Some(MapFileProblem::InvalidJson),
            Some(MapFileProblem::InvalidJson)
        )
    );
}

#[test]
fn Should_ReadConfigAsItIs_When_ItIsAnObjectOrAnArray() {
    // Arrange
    let documents = [
        r#"{"$config":{"provider":"azure","extra":1}}"#,
        r#"{"$config":[1]}"#,
        r#"{"$config":"azure"}"#,
        r#"{"$config":null}"#,
        "[]",
    ];

    // Act
    let actual = documents.map(|content| {
        read_config(&parse(content))
            .expect("a config")
            .to_compact_string()
    });

    // Assert
    assert_eq!(
        actual,
        [r#"{"provider":"azure","extra":1}"#, "[1]", "{}", "{}", "{}"]
    );
}
