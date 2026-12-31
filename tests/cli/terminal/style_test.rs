#![allow(non_snake_case)]

use std::collections::HashMap;

use envilder_cli::parser::color_flags::requested_color;
use envilder_cli::terminal::style::{ColorSupport, Terminal};

const TTY: Terminal = Terminal {
    stdout_is_tty: true,
    stdout_columns: Some(80),
    is_windows: false,
};

fn detect(arguments: &[&str], terminal: Terminal, variables: &[(&str, &str)]) -> ColorSupport {
    let arguments: Vec<String> = arguments.iter().map(|it| (*it).to_owned()).collect();
    let variables: HashMap<&str, &str> = variables.iter().copied().collect();
    ColorSupport::detect(requested_color(&arguments), terminal, &|name| {
        variables.get(name).map(|it| (*it).to_owned())
    })
}

#[test]
fn Should_ColorMessagesAndHelp_When_StdoutIsATerminal() {
    // Arrange
    let terminal = TTY;

    // Act
    let actual = detect(&[], terminal, &[]);

    // Assert
    assert_eq!((actual.messages, actual.help), (true, true));
}

#[test]
fn Should_NotColor_When_TheTerminalIsDumb() {
    // Arrange
    let variables = [("TERM", "dumb")];

    // Act
    let actual = detect(&[], TTY, &variables);

    // Assert
    assert_eq!((actual.messages, actual.help), (false, false));
}

#[test]
fn Should_ColorMessagesOnly_When_PipedOnWindows() {
    // Arrange
    let terminal = Terminal {
        is_windows: true,
        ..Terminal::default()
    };

    // Act
    let actual = detect(&[], terminal, &[]);

    // Assert
    assert_eq!((actual.messages, actual.help), (true, false));
}

#[test]
fn Should_NotColorMessages_When_NoColorIsAnArgument() {
    // Arrange
    let arguments = ["exec", "--", "node", "--no-color"];

    // Act
    let actual = detect(&arguments, TTY, &[]);

    // Assert
    assert!(!actual.messages);
}
