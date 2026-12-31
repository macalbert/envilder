#![allow(non_snake_case)]

use envilder_cli::terminal::hidden_line::{HiddenLine, HiddenLineOutcome};

fn value(text: &str) -> Option<HiddenLineOutcome> {
    Some(HiddenLineOutcome::Value(text.to_owned()))
}

fn outcome_of(typed: &[&str]) -> Option<HiddenLineOutcome> {
    let mut line = HiddenLine::default();
    for text in typed {
        line.feed(text);
    }
    line.outcome()
}

#[test]
fn Should_ReadTheValue_When_TheLineIsEditedAndSubmitted() {
    // Arrange
    let cases: [(&[&str], &str); 16] = [
        (&["abc\r"], "abc"),
        (&["abc\n"], "abc"),
        (&["abc\u{4}"], "abc"),
        (&["a", "b", "\r"], "ab"),
        (&[" a b \r"], " a b "),
        (&["a\tb\r"], "a\tb"),
        (&["a\u{1f4a5}\u{7f}\r"], "a"),
        (&["ab\u{8}\r"], "a"),
        (&["\u{7f}a\r"], "a"),
        (&["abc\u{15}d\r"], "d"),
        (&["a\u{1b}[D\u{1b}OCb\r"], "ab"),
        (&["a\u{1b}", "[", "Db\r"], "ab"),
        (&["\u{1b}[200~abc\u{1b}[201~\r"], "abc"),
        (&["a\u{1b}\r"], "a"),
        (&["a\u{1}\u{1a}b\r"], "ab"),
        (&["abc\r\n\r\n"], "abc"),
    ];

    // Act
    let actual = cases.map(|(typed, _)| outcome_of(typed));

    // Assert
    assert_eq!(actual, cases.map(|(_, expected)| value(expected)));
}

#[test]
fn Should_BeEmpty_When_NothingIsLeftToSubmit() {
    // Act
    let actual = [outcome_of(&["\r"]), outcome_of(&["a\u{7f}\r"])];

    // Assert
    assert_eq!(
        actual,
        [
            Some(HiddenLineOutcome::Empty),
            Some(HiddenLineOutcome::Empty)
        ]
    );
}

#[test]
fn Should_NoticeTheOtherLines_When_SeveralArePasted() {
    // Arrange
    let pastes: [&[&str]; 3] = [
        &["-----BEGIN-----\rfake"],
        &["fake-first\r", "fake-second\r"],
        &["\nabc\n"],
    ];

    // Act
    let actual = pastes.map(outcome_of);

    // Assert
    assert_eq!(
        actual,
        [const { Some(HiddenLineOutcome::MultipleLines) }; 3]
    );
}

#[test]
fn Should_BeCancelled_When_CtrlCIsPressed() {
    // Arrange
    let lines: [&[&str]; 2] = [&["abc\u{3}"], &["abc\r", "\u{3}"]];

    // Act
    let actual = lines.map(outcome_of);

    // Assert
    assert_eq!(actual, [const { Some(HiddenLineOutcome::Cancelled) }; 2]);
}

#[test]
fn Should_HaveNoOutcome_When_EnterWasNotPressed() {
    // Act
    let actual = outcome_of(&["abc"]);

    // Assert
    assert_eq!(actual, None);
}
