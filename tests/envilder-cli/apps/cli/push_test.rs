#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_cli::domain::ports::secret_provider::ProviderError;
use in_memory_cli::CliRun;

const SINGLE: [&str; 3] = [
    "--key=API_KEY",
    "--value=fake-api-key-value",
    "--secret-path=/fake/key",
];

#[test]
fn Should_PushAndRecordTheMapping_When_PushingOneSecret() {
    // Arrange
    let sut = CliRun::default();

    // Act
    let actual = sut.run(&SINGLE);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(
        sut.secret("/fake/key").as_deref(),
        Some("fake-api-key-value")
    );
    assert!(
        sut.files
            .get("envilder.json")
            .is_some_and(|it| it.contains("/fake/key"))
    );
    assert!(!actual.stdout.contains("fake-api-key-value"));
}

#[test]
fn Should_RestoreTheMapFile_When_ThePushFails() {
    // Arrange
    let sut = CliRun::default();
    *sut.vault.failure.borrow_mut() = Some(ProviderError::Failed("throttled".to_owned()));

    // Act
    let actual = sut.run(&SINGLE);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(sut.files.get("envilder.json"), None);
    assert!(
        actual
            .stderr
            .starts_with("Failed to push variable to secret store: ******key: throttled\n")
    );
}

#[test]
fn Should_PushEverySecretOfTheEnvFile_When_Pushing() {
    // Arrange
    let sut = CliRun::with_map_file(r#"{"A":"/fake/a","B":"/fake/a","C":"/fake/c"}"#);
    sut.files.put(".env", "A=fake-value\nB=fake-value\n");

    // Act
    let actual = sut.run(&["--push"]);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(sut.secret("/fake/a").as_deref(), Some("fake-value"));
    assert_eq!(sut.secret("/fake/c"), None);
    assert!(actual.stdout.contains("Pushed A, B="));
}

#[test]
fn Should_PushNothing_When_VariablesSharingASecretDiffer() {
    // Arrange
    let sut = CliRun::with_map_file(r#"{"A":"/fake/a","B":"/fake/a"}"#);
    sut.files.put(".env", "A=fake-one\nB=fake-two\n");

    // Act
    let actual = sut.run(&["--push"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(sut.secret("/fake/a"), None);
    assert!(actual.stderr.contains("Conflicting values for secret path"));
    assert!(!actual.stderr.contains("fake-one"));
}
