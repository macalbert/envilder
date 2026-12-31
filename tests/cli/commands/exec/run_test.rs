#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod support;

use envilder_core::domain::exec_exit_code::ChildExit;
use envilder_core::domain::ports::process_runner::ProcessError;
use support::{CliRun, Outcome};

const MAP_FILE: &str = r#"{"API_KEY": "/fake/api-key"}"#;

fn cli_with_secret() -> CliRun {
    CliRun::with_map_file(MAP_FILE).with_secret("/fake/api-key", "fake-value-123")
}

fn exec(cli: &CliRun) -> Outcome {
    cli.run(&["exec", "--", "tool", "--port", "80"])
}

#[test]
fn Should_StartTheCommandWithTheSecrets_When_EverySecretResolves() {
    // Arrange
    let cli = cli_with_secret();

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(actual.stdout, "");
    assert_eq!(
        actual.stderr,
        "envilder: 1 secret resolved (aws) \u{2192} tool \u{2026}\n"
    );
    let started = cli.processes.started.borrow();
    assert_eq!(started[0].program, "tool");
    assert_eq!(started[0].arguments, ["--port", "80"]);
    assert_eq!(
        started[0].added,
        [("API_KEY".to_owned(), "fake-value-123".to_owned())]
    );
}

#[test]
fn Should_NameTheProfileInTheSummary_When_AwsHasOne() {
    // Arrange
    let cli = cli_with_secret();

    // Act
    let actual = cli.run(&["exec", "--profile=dev", "--", "tool"]);

    // Assert
    assert_eq!(
        actual.stderr,
        "envilder: 1 secret resolved (aws, profile=dev) \u{2192} tool\n"
    );
}

#[test]
fn Should_WarnAndReplaceInheritedVariables_When_TheMapFileNamesThem() {
    // Arrange
    let mut cli = cli_with_secret();
    cli.processes.inherited = vec!["HOME".to_owned(), "API_KEY".to_owned()];

    // Act
    let actual = exec(&cli);

    // Assert
    assert!(
        actual
            .stderr
            .starts_with("Overriding inherited variables: API_KEY\n")
    );
    assert_eq!(cli.processes.started.borrow()[0].removed, ["API_KEY"]);
}

#[test]
fn Should_ReplaceAnotherCasing_When_OnWindows() {
    // Arrange
    let mut cli = cli_with_secret();
    cli.terminal.is_windows = true;
    cli.processes.inherited = vec!["Api_Key".to_owned()];

    // Act
    exec(&cli);

    // Assert
    assert_eq!(cli.processes.started.borrow()[0].removed, ["Api_Key"]);
}

#[test]
fn Should_ExitWithTheChildCode_When_TheChildFails() {
    // Arrange
    let cli = cli_with_secret();
    *cli.processes.result.borrow_mut() = Some(Ok(ChildExit::Code(3_221_225_477)));

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, -1_073_741_819);
}

#[test]
fn Should_ExitWith128PlusTheSignal_When_ASignalEndsTheChild() {
    // Arrange
    let cli = cli_with_secret();
    *cli.processes.result.borrow_mut() = Some(Ok(ChildExit::Signal(15)));

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 143);
}

#[test]
fn Should_ExitWithTheCodeOfTheFailure_When_TheCommandCannotStart() {
    let cases = [
        (ProcessError::NotFound, 127, "Command not found: tool\n"),
        (
            ProcessError::NotExecutable(None),
            126,
            "Permission denied: tool\n",
        ),
        (
            ProcessError::NotExecutable(Some("exec format error (ENOEXEC)".to_owned())),
            126,
            "Cannot execute tool: exec format error (ENOEXEC)\n",
        ),
    ];
    for (failure, exit_code, message) in cases {
        // Arrange
        let cli = cli_with_secret();
        *cli.processes.result.borrow_mut() = Some(Err(failure));

        // Act
        let actual = exec(&cli);

        // Assert
        assert_eq!(actual.exit_code, exit_code);
        assert!(actual.stderr.ends_with(message), "{}", actual.stderr);
    }
}

#[test]
fn Should_ExitWith125_When_EnvilderCannotStartTheCommand() {
    let cases = [
        (
            ProcessError::Start("the process could not be created".to_owned()),
            "Cannot start tool: the process could not be created",
        ),
        (
            ProcessError::EnvironmentTooLarge,
            "Environment too large to start the command (E2BIG).",
        ),
    ];
    for (failure, message) in cases {
        // Arrange
        let cli = cli_with_secret();
        *cli.processes.result.borrow_mut() = Some(Err(failure));

        // Act
        let actual = exec(&cli);

        // Assert
        assert_eq!(actual.exit_code, 125);
        assert!(actual.stderr.contains(message), "{}", actual.stderr);
    }
}

#[test]
fn Should_NotStartTheCommand_When_ASecretIsMissing() {
    // Arrange
    let cli = CliRun::with_map_file(r#"{"API_KEY": "/fake/api-key", "OTHER": "/fake/other"}"#)
        .with_secret("/fake/api-key", "fake-value-123");

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert_eq!(actual.stdout, "");
    assert!(actual.stderr.contains("RESOLVING SECRETS"));
    assert!(actual.stderr.contains("some secrets could not be fetched"));
    assert!(actual.stderr.contains("not found"));
    assert!(!actual.stderr.contains("fake-value-123"));
    assert!(cli.processes.started.borrow().is_empty());
}

#[test]
fn Should_NotStartTheCommand_When_ASecretIsEmpty() {
    // Arrange
    let cli = CliRun::with_map_file(MAP_FILE).with_secret("/fake/api-key", "");

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(actual.stderr.contains("empty"));
    assert!(cli.processes.started.borrow().is_empty());
}

#[test]
fn Should_NotStartTheCommand_When_AValueHasANulByte() {
    // Arrange
    let cli = CliRun::with_map_file(MAP_FILE).with_secret("/fake/api-key", "fake\0value");

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(actual.stderr.contains("API_KEY"));
    assert!(cli.processes.started.borrow().is_empty());
}

#[test]
fn Should_RefuseBeforeReadingSecrets_When_WindowsNamesDifferOnlyByCase() {
    // Arrange
    let mut cli = CliRun::with_map_file(r#"{"Token": "/fake/a", "TOKEN": "/fake/b"}"#);
    cli.terminal.is_windows = true;

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(actual.stderr.contains("differ only by case (Token, TOKEN)"));
}

#[test]
fn Should_Warn_When_TheMapFileDeclaresNoVariables() {
    // Arrange
    let cli = CliRun::with_map_file("{}");

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(
        actual.stderr,
        "Map file declares no variables.\nenvilder: 0 secrets resolved (aws) \u{2192} tool \u{2026}\n"
    );
}

#[test]
fn Should_MaskValuesOnStderr_When_OnGitHubActions() {
    // Arrange
    let mut cli = cli_with_secret();
    cli.environment.insert("GITHUB_ACTIONS", "true");

    // Act
    let actual = cli.run(&["exec", "--", "tool", "a\n::stop-commands::t"]);

    // Assert
    assert_eq!(actual.stdout, "");
    assert!(actual.stderr.starts_with("::add-mask::fake-value-123\n"));
    assert_eq!(actual.stderr.lines().count(), 2, "{}", actual.stderr);
}

#[test]
fn Should_NotStartTheCommand_When_AValueCannotBeMasked() {
    // Arrange
    let mut cli = cli_with_secret();
    cli.environment.insert("GITHUB_ACTIONS", "true");
    cli.is_stderr_closed = true;

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(cli.processes.started.borrow().is_empty());
}

#[test]
fn Should_StartTheCommand_When_StderrIsClosedAndNothingNeedsMasking() {
    // Arrange
    let mut cli = cli_with_secret();
    cli.is_stderr_closed = true;

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(cli.processes.started.borrow().len(), 1);
}

#[test]
fn Should_ReportOnInertLines_When_TheFailingInputIsOnGitHubActions() {
    // Arrange
    let mut cli = CliRun::default();
    cli.environment.insert("GITHUB_ACTIONS", "true");

    // Act
    let actual = cli.run(&["exec", "--map=x\n::stop-commands::t", "--", "tool"]);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(
        actual.stderr.lines().all(|line| !line.starts_with("::")),
        "{}",
        actual.stderr
    );
}

#[test]
fn Should_WarnOnAnInertLine_When_TheProfileIsIgnoredOnGitHubActions() {
    // Arrange
    let map = r#"{"$config":{"provider":"x\n::stop-commands::t","profile":"fake"},"A":"/fake/a"}"#;
    let mut cli = CliRun::with_map_file(map);
    cli.environment.insert("GITHUB_ACTIONS", "true");

    // Act
    let actual = cli.run(&["exec", "--", "tool"]);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(actual.stderr.contains("--profile is only supported"));
    assert!(
        actual.stderr.lines().all(|line| !line.starts_with("::")),
        "{}",
        actual.stderr
    );
}

#[test]
fn Should_ExitWith125_When_NoMapFileIsFound() {
    // Arrange
    let cli = CliRun::default();

    // Act
    let actual = exec(&cli);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(actual.stderr.contains("No map file found."));
}
