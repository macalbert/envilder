#![allow(non_snake_case)]

use envilder_core::domain::github_actions::{inert_log_line, mask_command};

#[test]
fn Should_EscapeTheValue_When_AMaskIsRegistered() {
    // Act
    let actual = mask_command("secret%value\r\nnext");

    // Assert
    assert_eq!(actual, "::add-mask::secret%25value%0D%0Anext");
}

#[test]
fn Should_KeepOneLine_When_MessageHasLineBreaks() {
    // Act
    let actual = inert_log_line("x\r\n::stop-commands::t");

    // Assert
    assert_eq!(actual, "x\\r\\n::stop-commands::t");
}

#[test]
fn Should_BreakTheLegacySyntax_When_MessageHoldsIt() {
    // Act
    let actual = inert_log_line("a ##[set-output] ###[x");

    // Assert
    assert_eq!(actual, "a #\\#[set-output] ##\\#[x");
}

#[test]
fn Should_BreakTheCommand_When_ItFollowsOnlyWhitespace() {
    // Act
    let actual = inert_log_line("\u{feff} \u{85}\t::add-mask::x");

    // Assert
    assert_eq!(actual, "\u{feff} \u{85}\t\\::add-mask::x");
}

#[test]
fn Should_KeepTheMessage_When_ColonsFollowText() {
    // Act
    let actual = inert_log_line("a :: b");

    // Assert
    assert_eq!(actual, "a :: b");
}
