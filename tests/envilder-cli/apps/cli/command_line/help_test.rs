#![allow(non_snake_case)]

#[path = "../../../support/in_memory_cli.rs"]
mod in_memory_cli;

use envilder_cli::apps::cli::style::Terminal;
use in_memory_cli::CliRun;

#[test]
fn Should_WrapDescriptions_When_TheTerminalIsNarrow() {
    // Arrange
    let sut = CliRun {
        terminal: Terminal {
            stdout_is_tty: true,
            stdout_columns: Some(70),
            is_windows: false,
        },
        environment: [("NO_COLOR", "1")].into(),
        ..CliRun::default()
    };

    // Act
    let actual = sut.run(&["validate", "--help"]);

    // Assert
    assert!(actual.stdout.contains(
        "\n  --envfile <path>   Compare the keys and the values of this env file\n                     \
         with the map file\n"
    ));
}
