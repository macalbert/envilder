#![allow(non_snake_case)]

use envilder_core::domain::env_file_comparison::{
    EnvFileDuplicate, EnvFileKeyComparison, EnvValueStatus,
};
use envilder_core::domain::map_file_validator::MapFileViolation;
use envilder_core::domain::secret_existence::SecretExistenceStatus;
use envilder_core::domain::validation_report::{
    CheckedEnvFile, CheckedKeys, CheckedMapFile, CheckedValue, RemoteKeyCheck, ValidationResults,
    validation_report,
};

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

fn a_valid_map_file() -> ValidationResults {
    ValidationResults {
        offline: false,
        map_file: Some(CheckedMapFile {
            path: utf16("envilder.json"),
            violations: vec![],
        }),
        keys: None,
        env_file: None,
        values: vec![],
        error: None,
    }
}

#[test]
fn Should_ReportEverySection_When_EveryStepRan() {
    // Arrange
    let results = ValidationResults {
        keys: Some(CheckedKeys {
            provider: utf16("aws"),
            checks: vec![RemoteKeyCheck {
                variable: utf16("A"),
                path: utf16("/app/a"),
                status: SecretExistenceStatus::AccessDenied,
                reason: Some(utf16("denied")),
            }],
        }),
        env_file: Some(CheckedEnvFile {
            path: utf16(".env"),
            comparison: EnvFileKeyComparison {
                present: vec!["A".to_owned()],
                missing: vec!["B".to_owned()],
                undeclared: vec!["C".to_owned()],
                duplicates: vec![EnvFileDuplicate {
                    key: "A".to_owned(),
                    count: 2,
                }],
            },
        }),
        values: vec![CheckedValue {
            variable: utf16("A"),
            status: EnvValueStatus::Differs,
            reason: None,
        }],
        ..a_valid_map_file()
    };

    // Act
    let actual = validation_report(&results).to_compact_string();

    // Assert
    assert_eq!(
        actual,
        concat!(
            r#"{"valid":false,"offline":false,"#,
            r#""mapFile":{"path":"envilder.json","valid":true,"errors":[]},"#,
            r#""keys":[{"name":"A","provider":"aws","path":"/app/a","status":"access_denied","reason":"denied"}],"#,
            r#""envFile":{"path":".env","valid":false,"#,
            r#""keys":[{"name":"A","status":"present","value":"differs"},{"name":"B","status":"missing"}],"#,
            r#""duplicates":[{"name":"A","count":2}],"undeclared":["C"]}}"#,
        )
    );
}

#[test]
fn Should_BeValid_When_OnlyTheMapFileWasChecked() {
    // Arrange
    let results = a_valid_map_file();

    // Act
    let actual = validation_report(&results).to_compact_string();

    // Assert
    assert_eq!(
        actual,
        r#"{"valid":true,"offline":false,"mapFile":{"path":"envilder.json","valid":true,"errors":[]}}"#
    );
}

#[test]
fn Should_BeInvalid_When_TheMapFileHasViolations() {
    // Arrange
    let results = ValidationResults {
        map_file: Some(CheckedMapFile {
            path: utf16("m"),
            violations: vec![MapFileViolation::new("PORT", "bad")],
        }),
        ..a_valid_map_file()
    };

    // Act
    let actual = validation_report(&results).to_compact_string();

    // Assert
    assert_eq!(
        actual,
        r#"{"valid":false,"offline":false,"mapFile":{"path":"m","valid":false,"errors":[{"key":"PORT","message":"bad"}]}}"#
    );
}

#[test]
fn Should_BeInvalid_When_TheRunStopped() {
    // Arrange
    let results = ValidationResults {
        map_file: None,
        error: Some(utf16("stopped")),
        ..a_valid_map_file()
    };

    // Act
    let actual = validation_report(&results).to_compact_string();

    // Assert
    assert_eq!(
        actual,
        r#"{"valid":false,"offline":false,"error":{"message":"stopped"}}"#
    );
}
