#![allow(non_snake_case)]

use envilder_core::domain::env_file::EnvFileEntry;
use envilder_core::domain::env_file_comparison::{
    EnvFileDuplicate, EnvFileKeyComparison, EnvValueComparison, EnvValueStatus, RemoteReading,
    compare_env_file_keys, compare_env_value, summarize_env_file_failures,
    summarize_value_failures,
};

fn texts(values: &[&str]) -> Vec<String> {
    values.iter().map(|value| (*value).to_owned()).collect()
}

fn units(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

fn entry(key: &str, value: &str) -> EnvFileEntry {
    EnvFileEntry {
        key: key.to_owned(),
        value: units(value),
    }
}

#[test]
fn Should_ListDeclaredKeyAsMissing_When_EnvFileLacksIt() {
    // Arrange
    let declared = texts(&["DB_URL", "API_KEY"]);

    // Act
    let actual = compare_env_file_keys(&declared, &texts(&["DB_URL", "DEBUG"]));

    // Assert
    assert_eq!(
        actual,
        EnvFileKeyComparison {
            present: texts(&["DB_URL"]),
            missing: texts(&["API_KEY"]),
            undeclared: texts(&["DEBUG"]),
            duplicates: vec![],
        }
    );
}

#[test]
fn Should_ListDuplicateOnceWithItsCount_When_KeyAppearsSeveralTimes() {
    // Arrange
    let assigned = texts(&["API_KEY", "EXTRA", "API_KEY", "EXTRA", "API_KEY"]);

    // Act
    let actual = compare_env_file_keys(&texts(&["API_KEY"]), &assigned);

    // Assert
    assert_eq!(
        actual.duplicates,
        vec![
            EnvFileDuplicate {
                key: "API_KEY".to_owned(),
                count: 3
            },
            EnvFileDuplicate {
                key: "EXTRA".to_owned(),
                count: 2
            },
        ]
    );
}

#[test]
fn Should_TreatKeysAsCaseSensitive_When_CaseDiffers() {
    // Arrange
    let declared = texts(&["API_KEY"]);

    // Act
    let actual = compare_env_file_keys(&declared, &texts(&["api_key"]));

    // Assert
    assert_eq!(actual.missing, declared);
}

#[test]
fn Should_CountMissingAndDuplicatedKeys_When_BothFail() {
    // Arrange
    let (missing, duplicated) = (2, 1);

    // Act
    let actual = summarize_env_file_failures(missing, duplicated, ".env");

    // Assert
    assert_eq!(actual, "2 missing from .env, 1 duplicated in .env");
}

#[test]
fn Should_ReturnEmpty_When_NothingIsMissingOrDuplicated() {
    // Arrange
    let (missing, duplicated) = (0, 0);

    // Act
    let actual = summarize_env_file_failures(missing, duplicated, ".env");

    // Assert
    assert_eq!(actual, "");
}

#[test]
fn Should_CountDiffersAndUnreadable_When_BothOccur() {
    // Arrange
    let statuses = [
        EnvValueStatus::Matches,
        EnvValueStatus::Differs,
        EnvValueStatus::Differs,
        EnvValueStatus::Unreadable,
    ];

    // Act
    let actual = summarize_value_failures(&statuses);

    // Assert
    assert_eq!(actual, "2 differ, 1 unreadable");
}

#[test]
fn Should_UseSingularVerb_When_OneValueDiffers() {
    // Arrange
    let statuses = [EnvValueStatus::Differs];

    // Act
    let actual = summarize_value_failures(&statuses);

    // Assert
    assert_eq!(actual, "1 differs");
}

#[test]
fn Should_CompareTheLastAssignment_When_EnvFileRepeatsKey() {
    // Arrange
    let entries = [entry("A", "fake-old"), entry("A", "fake-new")];
    let remote = RemoteReading::Read(units("fake-new"));

    // Act
    let actual = compare_env_value(&entries, "A", &remote);

    // Assert
    assert_eq!(actual.status, EnvValueStatus::Matches);
}

#[test]
fn Should_ReportDiffers_When_LocalAndRemoteValuesDiffer() {
    // Arrange
    let entries = [entry("A", "fake-local")];
    let remote = RemoteReading::Read(units("fake-remote"));

    // Act
    let actual = compare_env_value(&entries, "A", &remote);

    // Assert
    assert_eq!(actual.status, EnvValueStatus::Differs);
}

#[test]
fn Should_ReportDiffers_When_EnvFileLacksAVariableWithAnEmptyRemoteValue() {
    // Arrange
    let remote = RemoteReading::Read(vec![]);

    // Act
    let actual = compare_env_value(&[], "A", &remote);

    // Assert
    assert_eq!(actual.status, EnvValueStatus::Differs);
}

#[test]
fn Should_ReportNotFound_When_RemoteValueIsAbsent() {
    // Arrange
    let entries = [entry("A", "fake-local")];

    // Act
    let actual = compare_env_value(&entries, "A", &RemoteReading::Absent);

    // Assert
    assert_eq!(
        actual,
        EnvValueComparison {
            status: EnvValueStatus::Unreadable,
            reason: Some(units("not found")),
        }
    );
}

#[test]
fn Should_KeepTheProviderReason_When_ReadingFails() {
    // Arrange
    let remote = RemoteReading::Failed(units("access denied"));

    // Act
    let actual = compare_env_value(&[], "A", &remote);

    // Assert
    assert_eq!(actual.reason, Some(units("access denied")));
}
