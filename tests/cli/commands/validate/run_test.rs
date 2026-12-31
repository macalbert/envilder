#![allow(non_snake_case)]

#[path = "../../support/in_memory_cli.rs"]
mod in_memory_cli;

use in_memory_cli::CliRun;

const MAP: &str = r#"{"A":"/fake/a","B":"/fake/b"}"#;

#[test]
fn Should_FailNamingTheMissingSecret_When_ValidatingOnline() {
    // Arrange
    let sut = CliRun::with_map_file(MAP).with_secret("/fake/a", "fake-a");

    // Act
    let actual = sut.run(&["validate"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(actual.stdout.contains("Checking 2 secrets in aws"));
    assert_eq!(actual.stderr, "\u{2717} Validation failed: 1 missing\n");
}

#[test]
fn Should_CompareTheValuesWithoutPrintingThem_When_AnEnvFileIsGiven() {
    // Arrange
    let sut = CliRun::with_map_file(MAP)
        .with_secret("/fake/a", "fake-remote-a")
        .with_secret("/fake/b", "fake-remote-b");
    sut.files.put(".env", "A=fake-remote-a\nB=fake-local-b\n");

    // Act
    let actual = sut.run(&["validate", "--envfile=.env", "--format=json"]);

    // Assert
    assert_eq!(actual.exit_code, 1);
    assert!(actual.stdout.contains("\"value\": \"matches\""));
    assert!(actual.stdout.contains("\"value\": \"differs\""));
    assert!(!actual.stdout.contains("fake-remote-b"));
    assert!(!actual.stdout.contains("fake-local-b"));
}
