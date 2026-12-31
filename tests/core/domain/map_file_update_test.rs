#![allow(non_snake_case)]

use envilder_core::domain::map_file_target::MapFileTarget;
use envilder_core::domain::map_file_update::{
    MAP_FILE_SCHEMA_URL, MapFileUpdate, MapFileUpdateDecision, decide_map_file_update,
};

const KEY: &str = "API_KEY";
const SECRET_PATH: &str = "/envilder/demo/api-key";
const VAULT_URL: &str = "https://my-vault.vault.azure.net";

fn aws() -> MapFileTarget {
    MapFileTarget {
        provider: "aws".to_owned(),
        vault_url: None,
    }
}

fn azure() -> MapFileTarget {
    MapFileTarget {
        provider: "azure".to_owned(),
        vault_url: Some(VAULT_URL.to_owned()),
    }
}

fn decide(existing: Option<&str>, target: MapFileTarget, map_file: &str) -> MapFileUpdateDecision {
    decide_map_file_update(
        existing,
        &MapFileUpdate {
            key: KEY.to_owned(),
            secret_path: SECRET_PATH.to_owned(),
            target,
            map_file: map_file.to_owned(),
        },
    )
}

fn append_to(existing: &str) -> MapFileUpdateDecision {
    decide(Some(existing), aws(), "envilder.json")
}

fn create(map_file: &str) -> MapFileUpdateDecision {
    decide(None, aws(), map_file)
}

fn without_schema() -> MapFileUpdateDecision {
    MapFileUpdateDecision::Create(format!("{{\n  \"{KEY}\": \"{SECRET_PATH}\"\n}}\n"))
}

fn with_schema() -> MapFileUpdateDecision {
    MapFileUpdateDecision::Create(format!(
        "{{\n  \"$schema\": \"{MAP_FILE_SCHEMA_URL}\",\n  \"{KEY}\": \"{SECRET_PATH}\"\n}}\n"
    ))
}

#[test]
fn Should_OmitSchema_When_SchemaStoreCoversFileName() {
    // Arrange
    let map_files = [
        "envilder.json",
        "envilder.local.json",
        "envilder.prod.eu.json",
        "config/envilder.json",
        "C:\\repo\\envilder.staging.json",
    ];

    // Act
    let actual = map_files.map(create);

    // Assert
    assert_eq!(actual, map_files.map(|_| without_schema()));
}

#[test]
fn Should_AddSchema_When_SchemaStoreDoesNotCoverFileName() {
    // Arrange
    let map_files = [
        "config/secrets.json",
        "envilder-prod.json",
        "my-envilder.json",
        "envilder.jsonc",
        "envilder..json",
        "envilder.json/",
    ];

    // Act
    let actual = map_files.map(create);

    // Assert
    assert_eq!(actual, map_files.map(|_| with_schema()));
}

#[test]
fn Should_CreateAzureFileWithConfig_When_FileDoesNotExist() {
    // Arrange
    let target = azure();

    // Act
    let actual = decide(None, target, "envilder.json");

    // Assert
    assert_eq!(
        actual,
        MapFileUpdateDecision::Create(format!(
            "{{\n  \"$config\": {{\n    \"provider\": \"azure\",\n    \"vaultUrl\": \"{VAULT_URL}\"\n  }},\n  \"{KEY}\": \"{SECRET_PATH}\"\n}}\n"
        ))
    );
}

#[test]
fn Should_AppendKeyKeepingLayout_When_FileExists() {
    // Arrange
    let files = [
        "{\n    \"B\": \"/b\"\n}\n",
        "{\r\n\t\"B\": \"/b\"\r\n}\r\n",
        "{\n  \"B\": \"/b\"\n}",
        "{}",
    ];

    // Act
    let actual = files.map(append_to);

    // Assert
    assert_eq!(
        actual,
        [
            format!("{{\n    \"B\": \"/b\",\n    \"{KEY}\": \"{SECRET_PATH}\"\n}}\n"),
            format!("{{\r\n\t\"B\": \"/b\",\r\n\t\"{KEY}\": \"{SECRET_PATH}\"\r\n}}\r\n"),
            format!("{{\n  \"B\": \"/b\",\n  \"{KEY}\": \"{SECRET_PATH}\"\n}}"),
            format!("{{\n  \"{KEY}\": \"{SECRET_PATH}\"\n}}"),
        ]
        .map(MapFileUpdateDecision::Append)
    );
}

#[test]
fn Should_IndentFromTheFirstIndentedText_When_EarlierLinesAreBlank() {
    // Arrange
    let existing = "{\n  \n\u{20}\u{20}\r\n   \"B\": \"/b\"}";

    // Act
    let actual = append_to(existing);

    // Assert
    assert_eq!(
        actual,
        MapFileUpdateDecision::Append(format!(
            "{{\r\n   \"B\": \"/b\",\r\n   \"{KEY}\": \"{SECRET_PATH}\"\r\n}}"
        ))
    );
}

#[test]
fn Should_ReturnUnchanged_When_KeyAlreadyMappedToSamePath() {
    // Arrange
    let existing = format!("{{\"{KEY}\":\"{SECRET_PATH}\"}}");

    // Act
    let actual = append_to(&existing);

    // Assert
    assert_eq!(actual, MapFileUpdateDecision::Unchanged);
}

#[test]
fn Should_ReturnConflict_When_KeyHoldsAnotherValue() {
    // Arrange
    let files = [
        format!("{{\"{KEY}\":\"/other\"}}"),
        format!("{{\"{KEY}\":123}}"),
    ];

    // Act
    let actual = files.map(|existing| append_to(&existing));

    // Assert
    assert_eq!(
        actual,
        [
            MapFileUpdateDecision::Conflict,
            MapFileUpdateDecision::Conflict
        ]
    );
}

#[test]
fn Should_PreferTargetMismatchOverConflict_When_BothApply() {
    // Arrange
    let existing = format!(
        "{{\"$config\":{{\"provider\":\"azure\",\"vaultUrl\":\"{VAULT_URL}\"}},\"{KEY}\":\"/other\"}}"
    );

    // Act
    let actual = append_to(&existing);

    // Assert
    assert_eq!(actual, MapFileUpdateDecision::TargetMismatch(azure()));
}

#[test]
fn Should_ReturnInvalidJson_When_ContentIsNotAJsonObject() {
    // Arrange
    let files = ["{ not json", "[\"a\"]", "null", "\"a\"", ""];

    // Act
    let actual = files.map(append_to);

    // Assert
    assert_eq!(actual, files.map(|_| MapFileUpdateDecision::InvalidJson));
}

#[test]
fn Should_ReturnInvalidConfig_When_FileProviderIsNotText() {
    // Arrange
    let existing = r#"{"$config":{"provider":true}}"#;

    // Act
    let actual = append_to(existing);

    // Assert
    assert_eq!(
        actual,
        MapFileUpdateDecision::InvalidConfig(
            "$config.provider must be a string, not a boolean.".to_owned()
        )
    );
}
