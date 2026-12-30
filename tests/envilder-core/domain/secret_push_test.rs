#![allow(non_snake_case)]

use envilder_core::domain::secret_push::{PushCandidate, SecretPush, plan_secret_push};

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

fn candidate(variable: &str, path: &str, value: Option<&str>) -> PushCandidate {
    PushCandidate {
        variable: utf16(variable),
        path: utf16(path),
        value: value.map(utf16),
    }
}

#[test]
fn Should_PushEachPathOnce_When_VariablesShareItsValue() {
    // Arrange
    let candidates = [
        candidate("A", "/app/a", Some("fake-one")),
        candidate("B", "/app/b", Some("fake-two")),
        candidate("C", "/app/a", Some("fake-one")),
    ];

    // Act
    let actual = plan_secret_push(&candidates);

    // Assert
    assert_eq!(
        actual.secrets,
        Ok(vec![
            SecretPush {
                path: utf16("/app/a"),
                value: utf16("fake-one"),
                variables: vec![utf16("A"), utf16("C")],
            },
            SecretPush {
                path: utf16("/app/b"),
                value: utf16("fake-two"),
                variables: vec![utf16("B")],
            },
        ])
    );
}

#[test]
fn Should_WarnAboutTheVariable_When_EnvFileLacksIt() {
    // Arrange
    let candidates = [candidate("A", "/app/a", None)];

    // Act
    let actual = plan_secret_push(&candidates);

    // Assert
    assert_eq!(
        actual.warnings,
        [utf16(
            "Warning: Environment variable A not found in environment file"
        )]
    );
    assert_eq!(actual.secrets, Ok(vec![]));
}

#[test]
fn Should_RefuseWithMaskedValues_When_APathGetsTwoValues() {
    // Arrange
    let candidates = [
        candidate("A", "/app/key", Some("fake-value-one")),
        candidate("B", "/app/key", Some("fake-two")),
        candidate("C", "/app/c", None),
    ];

    // Act
    let actual = plan_secret_push(&candidates);

    // Assert
    assert_eq!(
        actual.secrets,
        Err(utf16(
            "Conflicting values for secret path '*****key': \
             'A' has value '***********one' but 'B' has value '********'"
        ))
    );
    assert!(actual.warnings.is_empty());
}
