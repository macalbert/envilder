#![allow(non_snake_case)]

use envilder_core::domain::secret_resolution::{
    UnresolvedReason, describe_unresolved_secret, find_unsettable_value_problem,
};

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

#[test]
fn Should_ReportNotFound_When_ThereIsNoValue() {
    // Act
    let actual = UnresolvedReason::of(None);

    // Assert
    assert_eq!(actual, Some(UnresolvedReason::NotFound));
}

#[test]
fn Should_ReportEmpty_When_ValueHasNoText() {
    // Act
    let actual = UnresolvedReason::of(Some(&[]));

    // Assert
    assert_eq!(actual, Some(UnresolvedReason::Empty));
}

#[test]
fn Should_ResolveTheSecret_When_ValueIsBlank() {
    // Act
    let actual = UnresolvedReason::of(Some(&utf16(" ")));

    // Assert
    assert_eq!(actual, None);
}

#[test]
fn Should_MaskThePathAndSayItWasSkipped_When_SecretIsNotFound() {
    // Act
    let actual = describe_unresolved_secret(&utf16("/app/key"), UnresolvedReason::NotFound);

    // Assert
    assert_eq!(actual.masked_path, utf16("*****key"));
    assert_eq!(actual.failure_reason, "not found");
    assert_eq!(
        actual.skipped_note,
        utf16("secret not found (path: *****key) \u{2014} skipped")
    );
}

#[test]
fn Should_SayThereIsNoValue_When_SecretIsEmpty() {
    // Act
    let actual = describe_unresolved_secret(&utf16("/app/key"), UnresolvedReason::Empty);

    // Assert
    assert_eq!(actual.failure_reason, "empty");
    assert_eq!(
        actual.skipped_note,
        utf16("no value found (path: *****key) \u{2014} skipped")
    );
}

#[test]
fn Should_NameTheFirstVariable_When_ValuesHoldANulByte() {
    // Arrange
    let secrets = [("A", "ok"), ("B", "x\0y"), ("C", "\0")];

    // Act
    let actual = find_unsettable_value_problem(secrets);

    // Assert
    assert_eq!(
        actual.as_deref(),
        Some("Secret for B contains a NUL byte and cannot be passed as an environment variable.")
    );
}
