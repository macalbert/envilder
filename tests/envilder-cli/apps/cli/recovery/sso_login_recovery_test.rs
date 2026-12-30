#![allow(non_snake_case)]

#[path = "../../../support/in_memory_cli.rs"]
mod support;

use envilder_cli::domain::ports::sso_login::{LoginOutcome, LoginOutput};
use envilder_core::domain::exec_exit_code::ChildExit;
use support::CliRun;

const MAP_FILE: &str = r#"{"API_KEY": "/fake/api-key"}"#;

fn expired(profile: Option<&str>) -> CliRun {
    CliRun::with_map_file(MAP_FILE)
        .with_secret("/fake/api-key", "fake-value-123")
        .with_expired_sso_session(profile)
}

fn interactive(profile: Option<&str>, answer: &str) -> CliRun {
    let mut cli = expired(profile);
    cli.terminal.stdout_is_tty = true;
    cli.console.is_stdin_terminal = true;
    cli.console.is_stderr_terminal = true;
    cli.console.answer = answer.to_owned();
    cli
}

#[test]
fn Should_OnlyReportTheExpiredSession_When_NobodyCanAnswer() {
    // Arrange
    let cli = expired(Some("dev"));

    // Act
    let actual = cli.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(
        actual
            .stderr
            .contains("GAME OVER \u{2014} SSO session expired")
    );
    assert!(actual.stderr.contains("ran out of lives."));
    assert!(actual.stderr.contains("aws sso login --profile dev"));
    assert!(!actual.stdout.contains("[y/N]"));
    assert!(cli.sign_in.calls.borrow().is_empty());
}

#[test]
fn Should_SignInAndPullAgain_When_TheAnswerIsYes() {
    // Arrange
    let cli = interactive(Some("dev"), " Y ");

    // Act
    let actual = cli.run(&["--profile=dev"]);

    // Assert
    assert_eq!(actual.exit_code, 0, "{}", actual.stderr);
    assert!(
        actual
            .stdout
            .contains("Run 'aws sso login --profile dev' now? [y/N] ")
    );
    assert!(actual.stderr.contains("1-UP! SSO session restored."));
    assert!(actual.stderr.contains("Warping back for your secrets"));
    assert!(actual.stderr.ends_with("\u{2b50} Level cleared.\n"));
    assert_eq!(
        *cli.sign_in.calls.borrow(),
        [(Some("dev".to_owned()), LoginOutput::Inherit)]
    );
    assert!(cli.files.get(".env").is_some());
}

#[test]
fn Should_KeepStdoutForTheChild_When_ExecSignsIn() {
    // Arrange
    let cli = interactive(None, "y");

    // Act
    let actual = cli.run(&["exec", "--", "tool"]);

    // Assert
    assert_eq!(actual.exit_code, 0, "{}", actual.stderr);
    assert_eq!(actual.stdout, "");
    assert!(actual.stderr.contains("Run 'aws sso login' now? [y/N] "));
    assert_eq!(*cli.sign_in.calls.borrow(), [(None, LoginOutput::Stderr)]);
    assert_eq!(cli.processes.started.borrow().len(), 1);
    assert!(actual.stderr.ends_with("\u{2b50} Level cleared.\n"));
}

#[test]
fn Should_NotReportSuccess_When_TheCommandFailsAfterSigningIn() {
    // Arrange
    let cli = interactive(None, "y");
    *cli.processes.result.borrow_mut() = Some(Ok(ChildExit::Code(42)));

    // Act
    let actual = cli.run(&["exec", "--", "tool"]);

    // Assert
    assert_eq!(actual.exit_code, 42);
    assert!(actual.stderr.contains("SSO session restored."));
    assert!(!actual.stderr.contains("Level cleared."));
}

#[test]
fn Should_PushAgain_When_TheSessionIsRestored() {
    // Arrange
    let cli = interactive(None, "y");
    cli.files.put(".env", "API_KEY=fake-new-value\n");

    // Act
    let actual = cli.run(&["--push"]);

    // Assert
    assert_eq!(actual.exit_code, 0, "{}", actual.stderr);
    assert_eq!(
        cli.secret("/fake/api-key").as_deref(),
        Some("fake-new-value")
    );
}

#[test]
fn Should_CheckAgain_When_ValidateSignsIn() {
    // Arrange
    let cli = interactive(None, "y");

    // Act
    let actual = cli.run(&["validate"]);

    // Assert
    assert_eq!(actual.exit_code, 0, "{}", actual.stderr);
    assert_eq!(*cli.sign_in.calls.borrow(), [(None, LoginOutput::Inherit)]);
}

#[test]
fn Should_PromptOnStderr_When_ValidateReportsJson() {
    // Arrange
    let mut cli = interactive(None, "n");
    cli.terminal.stdout_is_tty = false;

    // Act
    let actual = cli.run(&["validate", "--format=json"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(actual.stderr.contains("[y/N] "));
    assert!(
        actual
            .stdout
            .contains("Validation stopped before every check finished.")
    );
}

#[test]
fn Should_Stop_When_TheAnswerIsNotYes() {
    for answer in ["", "n", "yes"] {
        // Arrange
        let cli = interactive(None, answer);

        // Act
        let actual = cli.run(&[]);

        // Assert
        assert_eq!(actual.exit_code, 1);
        assert!(
            actual
                .stderr
                .contains("Skipped. Run the command above when ready, then re-run envilder.\n")
        );
        assert!(cli.sign_in.calls.borrow().is_empty());
    }
}

#[test]
fn Should_ExitWith125_When_ExecSignInIsDeclined() {
    // Arrange
    let cli = interactive(None, "n");

    // Act
    let actual = cli.run(&["exec", "--", "tool"]);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert!(cli.processes.started.borrow().is_empty());
}

#[test]
fn Should_ExplainWhy_When_SigningInFails() {
    let cases = [
        (
            LoginOutcome::CliNotFound,
            "The AWS CLI was not found on your PATH. Install it, then run the command above.\n",
        ),
        (
            LoginOutcome::Failed,
            "Login did not complete. Try again, then re-run envilder.\n",
        ),
    ];
    for (outcome, message) in cases {
        // Arrange
        let mut cli = interactive(None, "y");
        cli.sign_in.outcome = Some(outcome);

        // Act
        let actual = cli.run(&[]);

        // Assert
        assert_eq!(actual.exit_code, 1);
        assert!(actual.stderr.ends_with(message), "{}", actual.stderr);
    }
}

#[test]
fn Should_OfferToSignInOnce_When_TheSessionIsStillExpired() {
    // Arrange
    let mut cli = interactive(None, "y");
    cli.sign_in.leaves_session_expired = true;

    // Act
    let actual = cli.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(cli.sign_in.calls.borrow().len(), 1);
    assert_eq!(actual.stderr.matches("SSO session expired").count(), 2);
    assert!(!actual.stderr.contains("Level cleared."));
}
