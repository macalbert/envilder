#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_core::domain::ports::secret_provider::ProviderError;
use in_memory_cli::CliRun;

const MAP: &str = r#"{"TOKEN":"/fake/token","ABSENT":"/fake/absent"}"#;

const SINGLE: [&str; 3] = [
    "--key=API_KEY",
    "--value=fake-api-key-value",
    "--secret-path=/fake/key",
];

#[test]
fn Should_WriteTheSecretsOverTheFile_When_Pulling() {
    // Arrange
    let sut = CliRun::with_map_file(MAP).with_secret("/fake/token", "fake-token-value");
    sut.files.put(".env", "KEPT=yes\r\nTOKEN=old\r\n");

    // Act
    let actual = sut.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(
        sut.files.get(".env").as_deref(),
        Some("KEPT=yes\r\nTOKEN=fake-token-value\r\n")
    );
    assert!(actual.stdout.contains("1/2 secrets loaded"));
    assert!(!actual.stdout.contains("fake-token-value"));
    assert!(actual.stderr.contains("secret not found"));
}

#[test]
fn Should_WriteNothing_When_ASecretCannotBeFetched() {
    // Arrange
    let sut = CliRun::with_map_file(MAP);
    *sut.vault.failure.borrow_mut() = Some(ProviderError::Failed("Access denied".to_owned()));

    // Act
    let actual = sut.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(sut.files.get(".env"), None);
    assert!(actual.stderr.contains("some secrets could not be fetched"));
}

#[test]
fn Should_ShowTheExpiredScreen_When_TheCredentialsExpired() {
    // Arrange
    let sut = CliRun::with_map_file(MAP);
    *sut.vault.failure.borrow_mut() = Some(ProviderError::CredentialsExpired);

    // Act
    let actual = sut.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(actual.stderr.contains("AWS credentials expired"));
}

#[test]
fn Should_RejectTheProvider_When_ItIsNotText() {
    for provider in ["false", "0", "7", "[]"] {
        // Arrange
        let map = format!(r#"{{"$config":{{"provider":{provider}}},"TOKEN":"/fake/token"}}"#);
        let sut = CliRun::with_map_file(&map).with_secret("/fake/token", "fake-token-value");

        // Act
        let actual = sut.run(&[]);

        // Assert
        assert_eq!(actual.exit_code, 1, "{provider}");
        assert_eq!(sut.files.get(".env"), None, "{provider}");
        assert!(
            actual.stderr.contains("$config.provider must be a string"),
            "{provider}"
        );
    }
}

#[test]
fn Should_RejectTheProfile_When_ItIsNotText() {
    for profile in ["true", "123", r#"["fake"]"#, "{}"] {
        // Arrange
        let map = format!(r#"{{"$config":{{"profile":{profile}}},"TOKEN":"/fake/token"}}"#);
        let sut = CliRun::with_map_file(&map).with_secret("/fake/token", "fake-token-value");

        // Act
        let actual = sut.run(&[]);

        // Assert
        assert_eq!(actual.exit_code, 1, "{profile}");
        assert_eq!(sut.files.get(".env"), None, "{profile}");
        assert!(
            actual.stderr.contains("$config.profile must be a string"),
            "{profile}"
        );
    }
}

#[test]
fn Should_IgnoreTheProfile_When_ItIsFalsy() {
    for profile in ["null", "false", "0", "\"\""] {
        // Arrange
        let map = format!(r#"{{"$config":{{"profile":{profile}}},"TOKEN":"/fake/token"}}"#);
        let sut = CliRun::with_map_file(&map).with_secret("/fake/token", "fake-token-value");

        // Act
        let actual = sut.run(&[]);

        // Assert
        assert_eq!(actual.exit_code, 0, "{profile}");
        assert!(sut.files.get(".env").is_some(), "{profile}");
    }
}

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
