#![allow(non_snake_case)]

use envilder_core::application::exec_with_secrets::command_line_formatter::format_program;

#[test]
fn Should_HideTheArguments_When_FormattingAProgram() {
    // Arrange
    let arguments = ["--token", "sk-fake-do-not-echo"].map(str::to_owned);

    // Act
    let actual = format_program("my tool", &arguments);

    // Assert
    assert_eq!(actual, "\"my tool\" \u{2026}");
}
