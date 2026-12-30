#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use in_memory_cli::CliRun;

const SECRET: &str = "sk-fake-do-not-echo";

#[test]
fn Should_ReportAValidMapFile_When_ValidatingOffline() {
    // Arrange
    let sut = CliRun::with_map_file(r#"{"A":"/fake/a"}"#);

    // Act
    let actual = sut.run(&["validate", "--offline"]);

    // Assert
    assert_eq!(actual.exit_code, 0);
    assert_eq!(
        actual.stdout,
        "✓ Map file valid: envilder.json\n  Remote validation skipped (--offline): \
         no provider was called, so the secrets were not checked.\n"
    );
}

#[test]
fn Should_PrintOneJsonDocument_When_TheMapFileCannotBeRead() {
    // Arrange
    let sut = CliRun::default();

    // Act
    let actual = sut.run(&[
        "validate",
        "--offline",
        "--format=json",
        "--map=absent.json",
    ]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(
        actual.stdout,
        "{\n  \"valid\": false,\n  \"offline\": true,\n  \"error\": {\n    \
         \"message\": \"Failed to read map file: absent.json\"\n  }\n}\n"
    );
}

#[test]
fn Should_NotEchoTheValue_When_AnOptionIsMistyped() {
    // Arrange
    let sut = CliRun::default();

    // Act
    let actual = sut.run(&[&format!("--vaule={SECRET}")]);

    // Assert
    assert_eq!(
        actual.stderr,
        "error: unknown option '--vaule' (Did you mean --value?)\n"
    );
}

#[test]
fn Should_ExitWithOne_When_PullingIsNotAvailable() {
    // Arrange
    let sut = CliRun::with_map_file("{}");

    // Act
    let actual = sut.run(&[]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(
        actual.stderr,
        "error: pulling and pushing secrets is not available in this build yet.\n"
    );
}

#[test]
fn Should_ExitWith125_When_ExecIsNotAvailable() {
    // Arrange
    let sut = CliRun::with_map_file("{}");

    // Act
    let actual = sut.run(&["exec", "--", "node"]);

    // Assert
    assert_eq!(actual.exit_code, 125);
    assert_eq!(
        actual.stderr,
        "error: exec is not available in this build yet.\n"
    );
}

#[test]
fn Should_ExitWithOne_When_RemoteValidationIsNotAvailable() {
    // Arrange
    let sut = CliRun::with_map_file("{}");

    // Act
    let actual = sut.run(&["validate"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(
        actual.stderr,
        "error: validate without --offline is not available in this build yet.\n"
    );
}

#[test]
fn Should_ExitWithOne_When_EnvFileComparisonIsNotAvailable() {
    // Arrange
    let sut = CliRun::with_map_file("{}");

    // Act
    let actual = sut.run(&["validate", "--offline", "--envfile=.env"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert_eq!(
        actual.stderr,
        "error: validate --envfile is not available in this build yet.\n"
    );
}

#[test]
fn Should_PrintOneJsonDocument_When_TheValidationIsUnavailable() {
    let cases: [(&[&str], bool, &str); 2] = [
        (&[], false, "validate without --offline is"),
        (
            &["--offline", "--envfile=.env"],
            true,
            "validate --envfile is",
        ),
    ];
    for (options, offline, feature) in cases {
        // Arrange
        let sut = CliRun::with_map_file(r#"{"A":"/fake/a"}"#);
        let args = [&["validate", "--format=json"], options].concat();

        // Act
        let actual = sut.run(&args);

        // Assert
        let message = format!("{feature} not available in this build yet.");
        assert_eq!(actual.exit_code, 1);
        assert_eq!(actual.stderr, format!("error: {message}\n"));
        assert_eq!(
            actual.stdout,
            format!(
                "{{\n  \"valid\": false,\n  \"offline\": {offline},\n  \"error\": {{\n    \
                 \"message\": \"{message}\"\n  }}\n}}\n"
            )
        );
    }
}
