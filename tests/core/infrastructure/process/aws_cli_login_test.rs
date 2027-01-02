#![allow(non_snake_case)]

//! A fake AWS CLI only: the real one is never started.

use std::path::PathBuf;

use envilder_core::domain::ports::sso_login::{LoginOutcome, LoginOutput, SsoLogin};
use envilder_core::infrastructure::process::aws_cli_login::AwsCliLogin;

#[test]
fn Should_ReportThatTheCliIsMissing_When_ThereIsNoProgram() {
    // Arrange
    let login = AwsCliLogin::of(PathBuf::from("envilder-no-such-aws"));

    // Act
    let actual = login.login(None, LoginOutput::Inherit);

    // Assert
    assert_eq!(actual, LoginOutcome::CliNotFound);
}

#[cfg(unix)]
#[test]
fn Should_SignInWithTheProfile_When_OneIsConfigured() {
    use std::fs;
    use std::os::unix::fs::PermissionsExt;

    let cases = [
        (
            Some("dev"),
            "sso login --profile dev",
            LoginOutcome::Succeeded,
        ),
        (None, "sso login", LoginOutcome::Succeeded),
        (
            Some("other"),
            "sso login --profile dev",
            LoginOutcome::Failed,
        ),
    ];
    let folder = PathBuf::from(env!("CARGO_TARGET_TMPDIR")).join("fake-aws");
    fs::create_dir_all(&folder).expect("a folder");
    for (index, (profile, expected, outcome)) in cases.into_iter().enumerate() {
        // Arrange
        let program = folder.join(format!("aws-{index}"));
        let script = format!("#!/bin/sh\ntest \"$*\" = \"{expected}\"\n");
        fs::write(&program, script).expect("a fake AWS CLI");
        fs::set_permissions(&program, fs::Permissions::from_mode(0o755)).expect("permissions");

        // Act
        let actual = AwsCliLogin::of(program).login(profile, LoginOutput::Stderr);

        // Assert
        assert_eq!(actual, outcome);
    }
}
