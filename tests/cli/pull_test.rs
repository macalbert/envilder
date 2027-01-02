#![allow(non_snake_case)]

#[path = "support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_cli::domain::ports::secret_provider::ProviderError;
use in_memory_cli::CliRun;

const MAP: &str = r#"{"TOKEN":"/fake/token","ABSENT":"/fake/absent"}"#;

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
fn Should_KeepEveryLineOutsideTheMapFile_When_AVariableIsRepeated() {
    // Arrange
    let sut = CliRun::with_map_file(MAP).with_secret("/fake/token", "fake-token-value");
    sut.files.put(
        ".env",
        "OTHER=one\nTOKEN=old\nABSENT=kept\nOTHER=two\nTOKEN=older\n",
    );

    // Act
    let actual = sut.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(
        sut.files.get(".env").as_deref(),
        Some("OTHER=one\nTOKEN=fake-token-value\nABSENT=kept\nOTHER=two\nTOKEN=fake-token-value\n")
    );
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
