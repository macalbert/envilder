#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_cli::terminal::hidden_line::HiddenLineOutcome;
use envilder_core::domain::ports::secret_provider::ProviderError;
use in_memory_cli::{CliRun, FakeConsole};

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

const WITHOUT_VALUE: [&str; 2] = ["--key=API_KEY", "--secret-path=/fake/key"];
const REQUIRED_OPTIONS: &str =
    "Single-secret push requires non-empty --key, --value, and --secret-path.";

const WINDOWS_PATH: &str = "Invalid --secret-path value: it is a Windows path. Nothing was pushed.";

fn on_a_terminal(typed: HiddenLineOutcome) -> CliRun {
    CliRun {
        console: FakeConsole {
            is_stdin_terminal: true,
            is_stderr_terminal: true,
            hidden_line: Some(typed),
            ..FakeConsole::default()
        },
        ..CliRun::default()
    }
}

#[test]
fn Should_PushTheTypedValueAndRecordIt_When_TheValueIsLeftOut() {
    // Arrange
    let sut = on_a_terminal(HiddenLineOutcome::Value("fake-typed-value".to_owned()));

    // Act
    let actual = sut.run(&WITHOUT_VALUE);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(actual.stderr, "Value for API_KEY (hidden): \n");
    assert_eq!(sut.secret("/fake/key").as_deref(), Some("fake-typed-value"));
    assert!(sut.files.get("envilder.json").is_some());
    assert!(!actual.stdout.contains("fake-typed-value"));
}

#[test]
fn Should_AskOnce_When_TheSsoSessionIsRenewed() {
    // Arrange
    let mut sut = on_a_terminal(HiddenLineOutcome::Value("fake-typed-value".to_owned()));
    sut.console.answer = "y".to_owned();
    sut.terminal.stdout_is_tty = true;
    let sut = sut.with_expired_sso_session(None);

    // Act
    let actual = sut.run(&WITHOUT_VALUE);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(actual.stderr.matches("Value for API_KEY").count(), 1);
    assert_eq!(sut.secret("/fake/key").as_deref(), Some("fake-typed-value"));
}

#[test]
fn Should_PushNothing_When_NoSingleLineIsTyped() {
    // Arrange
    let cases = [
        (
            HiddenLineOutcome::Empty,
            1,
            "No value was entered. Nothing was pushed.",
        ),
        (
            HiddenLineOutcome::MultipleLines,
            1,
            "The value has more than one line. Nothing was pushed. To push it:\n\
             \x20 1. Make sure envilder.json has the entry \"API_KEY\": \"/fake/key\".\n\
             \x20 2. Add API_KEY to your .env file, with the value in double quotes.\n\
             \x20 3. Run envilder --push with the same options, without --key and --secret-path.",
        ),
        (
            HiddenLineOutcome::Cancelled,
            130,
            "Cancelled. Nothing was pushed.",
        ),
    ];

    for (typed, exit_code, message) in cases {
        let sut = on_a_terminal(typed);

        // Act
        let actual = sut.run(&WITHOUT_VALUE);

        // Assert
        assert_eq!(actual.exit_code, exit_code);
        assert!(actual.stderr.contains(message), "{}", actual.stderr);
        assert_eq!(sut.secret("/fake/key"), None);
        assert_eq!(sut.files.get("envilder.json"), None);
    }
}

#[test]
fn Should_FailWithoutAsking_When_NobodyCanAnswer() {
    // Arrange
    let piped_input = CliRun {
        console: FakeConsole {
            is_stderr_terminal: true,
            ..FakeConsole::default()
        },
        ..CliRun::default()
    };
    let piped_errors = CliRun {
        console: FakeConsole {
            is_stdin_terminal: true,
            ..FakeConsole::default()
        },
        ..CliRun::default()
    };
    let mut in_ci = on_a_terminal(HiddenLineOutcome::Empty);
    in_ci.environment.insert("CI", "true");

    // Act
    let actual = [piped_input, piped_errors, in_ci].map(|sut| sut.run(&WITHOUT_VALUE));

    // Assert
    assert!(actual.iter().all(|it| it.exit_code == 1));
    assert!(actual.iter().all(|it| it.stderr.contains(REQUIRED_OPTIONS)));
    assert!(actual.iter().all(|it| !it.stderr.contains("hidden")));
}

#[test]
fn Should_FailWithoutAsking_When_TheValueIsEmpty() {
    // Arrange
    let sut = on_a_terminal(HiddenLineOutcome::Empty);

    // Act
    let actual = sut.run(&["--key=API_KEY", "--value=", "--secret-path=/fake/key"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(actual.stderr.contains(REQUIRED_OPTIONS));
}

#[test]
fn Should_PushNothing_When_TheSecretPathIsAWindowsPath() {
    // Arrange
    let cases = [
        vec!["--key=A", "--value=fake", "--secret-path=C:/Git/app/a"],
        vec!["--key=A", "--secret-path=C:/Git/app/a"],
        vec!["--key=A", "--value=fake", "--ssm-path=D:/app/a"],
    ];

    for arguments in cases {
        let sut = on_a_terminal(HiddenLineOutcome::Value("fake".to_owned()));

        // Act
        let actual = sut.run(&arguments);

        // Assert
        assert_eq!(actual.exit_code, 1);
        assert!(actual.stderr.contains(WINDOWS_PATH), "{}", actual.stderr);
        assert!(!actual.stderr.contains("hidden"));
        assert_eq!(sut.files.get("envilder.json"), None);
    }
}
