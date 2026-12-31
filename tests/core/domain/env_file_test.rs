#![allow(non_snake_case)]

use envilder_core::domain::env_file::parse_env_file_entries;

const LINE_SEPARATOR: char = '\u{2028}';

fn parse(content: &str) -> Vec<(String, String)> {
    let units: Vec<u16> = content.encode_utf16().collect();
    parse_env_file_entries(&units)
        .into_iter()
        .map(|entry| (entry.key, String::from_utf16_lossy(&entry.value)))
        .collect()
}

fn pairs(expected: &[(&str, &str)]) -> Vec<(String, String)> {
    expected
        .iter()
        .map(|(key, value)| ((*key).to_owned(), (*value).to_owned()))
        .collect()
}

fn assert_reads(content: &str, expected: &[(&str, &str)]) {
    assert_eq!(parse(content), pairs(expected), "content: {content:?}");
}

#[test]
fn Should_KeepEveryAssignmentInOrder_When_KeyRepeats() {
    // Arrange
    let content = "# heading\n\nA=1\nexport B=\"two\"\nA=3 # again\n";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(actual, pairs(&[("A", "1"), ("B", "two"), ("A", "3")]));
}

#[test]
fn Should_AcceptTheSeparatorsAndKeys_When_LineUsesThem() {
    // Arrange
    let cases: [(&str, &[(&str, &str)]); 9] = [
        ("Database/Password=x", &[("Database/Password", "x")]),
        (
            "APP.NAME=1\nAPP-NAME=2",
            &[("APP.NAME", "1"), ("APP-NAME", "2")],
        ),
        ("B: two", &[("B", "two")]),
        ("B:two", &[]),
        ("A  =  1", &[("A", "1")]),
        ("A\n= 1", &[("A", "1")]),
        ("export A=1", &[("A", "1")]),
        ("export =1", &[("export", "1")]),
        ("export\nA=1", &[("A", "1")]),
    ];

    // Act & Assert
    cases
        .iter()
        .for_each(|(content, expected)| assert_reads(content, expected));
}

#[test]
fn Should_SkipTheLine_When_ItIsNotAnAssignment() {
    // Arrange
    let content = "LOST NAME=1\nA=2\nnot an assignment\n=3\nÑ=4";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(actual, pairs(&[("A", "2")]));
}

#[test]
fn Should_UnwrapQuotes_When_ValueIsQuoted() {
    // Arrange
    let cases: [(&str, &[(&str, &str)]); 8] = [
        (
            "A='single'\nB=\"double\"\nC=`tick`",
            &[("A", "single"), ("B", "double"), ("C", "tick")],
        ),
        (
            "A=\"first\nsecond\"\nB=after",
            &[("A", "first\nsecond"), ("B", "after")],
        ),
        ("A=\n'below'", &[("A", "below")]),
        (r"A='it\'s'", &[("A", r"it\'s")]),
        (r"A='end\'", &[("A", r"end\")]),
        ("A='open\nB=1", &[("A", "'open"), ("B", "1")]),
        ("A='a' b", &[("A", "'a' b")]),
        ("A=\" kept \" # note", &[("A", " kept ")]),
    ];

    // Act & Assert
    cases
        .iter()
        .for_each(|(content, expected)| assert_reads(content, expected));
}

#[test]
fn Should_ExpandLineBreakEscapes_When_ValueIsDoubleQuoted() {
    // Arrange
    let content = "A=\"line\\nbreak\\rreturn\"\nB='line\\nbreak'\nC=line\\nbreak";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(
        actual,
        pairs(&[
            ("A", "line\nbreak\rreturn"),
            ("B", "line\\nbreak"),
            ("C", "line\\nbreak")
        ])
    );
}

#[test]
fn Should_DropTheComment_When_HashIsOutsideQuotes() {
    // Arrange
    let content = "# heading\nA=1 # trailing\nB=\"#kept\"\nC=a#b\nD=#all";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(
        actual,
        pairs(&[("A", "1"), ("B", "#kept"), ("C", "a"), ("D", "")])
    );
}

#[test]
fn Should_ReadEmptyValues_When_NothingFollowsTheSeparator() {
    // Arrange
    let content = "A=\nB=\"\"\nC=";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(actual, pairs(&[("A", ""), ("B", ""), ("C", "")]));
}

#[test]
fn Should_TreatCarriageReturnsAsLineBreaks_When_FileUsesThem() {
    // Arrange
    let content = "A=1\r\nB=\"x\r\ny\"\rC=3";

    // Act
    let actual = parse(content);

    // Assert
    assert_eq!(actual, pairs(&[("A", "1"), ("B", "x\ny"), ("C", "3")]));
}

#[test]
fn Should_TreatJavaScriptSpacesAsBlanks_When_LineHoldsThem() {
    // Arrange
    let content = format!("\u{feff}A=1\n\u{a0}B=\u{a0}2\u{a0}\n{LINE_SEPARATOR}C=3");

    // Act
    let actual = parse(&content);

    // Assert
    assert_eq!(actual, pairs(&[("A", "1"), ("B", "2"), ("C", "3")]));
}

#[test]
fn Should_UnwrapEveryQuotedLine_When_UnquotedValueHoldsALineSeparator() {
    // Arrange
    let content = format!("A=x{LINE_SEPARATOR}'y'");

    // Act
    let actual = parse(&content);

    // Assert
    assert_eq!(actual, pairs(&[("A", "x\u{2028}y")]));
}

#[test]
fn Should_KeepHalfASurrogatePair_When_AValueHoldsOne() {
    // Arrange
    let content = [u16::from(b'A'), u16::from(b'='), 0xD800];

    // Act
    let actual = parse_env_file_entries(&content);

    // Assert
    assert_eq!(actual[0].value, vec![0xD800]);
}
