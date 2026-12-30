#![allow(non_snake_case)]

use envilder_core::domain::json_document::JsonValue;

fn rewrite(content: &str) -> String {
    JsonValue::parse(content)
        .expect("a JSON document")
        .to_pretty_string("  ")
}

#[test]
fn Should_ListIntegerLikeKeysFirstAscending_When_Writing() {
    // Arrange
    let content = r#"{"b":1,"10":2,"2":3,"a":4,"01":5,"4294967295":6,"4294967294":7}"#;

    // Act
    let actual = JsonValue::parse(content).expect("JSON").to_compact_string();

    // Assert
    assert_eq!(
        actual,
        r#"{"2":3,"10":2,"4294967294":7,"b":1,"a":4,"01":5,"4294967295":6}"#
    );
}

#[test]
fn Should_KeepFirstPositionAndLastValue_When_KeyIsRepeated() {
    // Arrange
    let content = r#"{"a":1,"b":2,"a":3}"#;

    // Act
    let actual = JsonValue::parse(content).expect("JSON").to_compact_string();

    // Assert
    assert_eq!(actual, r#"{"a":3,"b":2}"#);
}

#[test]
fn Should_WriteNumbersAsJavaScript_When_Writing() {
    // Arrange
    let content = "[1.0,-0,1e21,1e-7,0.000001,123e-2,1E400,-1e400,9007199254740993,100]";

    // Act
    let actual = JsonValue::parse(content).expect("JSON").to_compact_string();

    // Assert
    assert_eq!(
        actual,
        "[1,0,1e+21,1e-7,0.000001,1.23,null,null,9007199254740992,100]"
    );
}

#[test]
fn Should_EscapeStringsAsJavaScript_When_Writing() {
    // Arrange
    let content = r#"["\u0041\/\b\f\n\r\t\u001F\u007f\u2028","\uD800","\ud83d\ude00","\udc00x"]"#;

    // Act
    let actual = JsonValue::parse(content).expect("JSON").to_compact_string();

    // Assert
    assert_eq!(
        actual,
        "[\"A/\\b\\f\\n\\r\\t\\u001f\u{7f}\u{2028}\",\"\\ud800\",\"\u{1f600}\",\"\\udc00x\"]"
    );
}

#[test]
fn Should_IndentEveryLevel_When_WritingPretty() {
    // Arrange
    let content = r#"{"a":{},"b":[],"c":[true,null],"d":{"e":false}}"#;

    // Act
    let actual = rewrite(content);

    // Assert
    assert_eq!(
        actual,
        "{\n  \"a\": {},\n  \"b\": [],\n  \"c\": [\n    true,\n    null\n  ],\n  \"d\": {\n    \"e\": false\n  }\n}"
    );
}

#[test]
fn Should_UseOnlyTenCharactersOfIndent_When_IndentIsLonger() {
    // Arrange
    let document = JsonValue::parse(r#"{"a":1}"#).expect("JSON");

    // Act
    let actual = document.to_pretty_string(&" ".repeat(12));

    // Assert
    assert_eq!(actual, format!("{{\n{}\"a\": 1\n}}", " ".repeat(10)));
}

#[test]
fn Should_RejectDocument_When_ItIsNotJson() {
    // Arrange
    let documents = [
        "",
        "{",
        "{\"a\":1,}",
        "[1,]",
        "01",
        "1.",
        ".5",
        "+1",
        "NaN",
        "Infinity",
        "tru",
        "'a'",
        "{a:1}",
        "\"\t\"",
        "\"\\x41\"",
        "\"\\u12\"",
        "\"\\u+123\"",
        "1 2",
        "\u{feff}{}",
        "\u{a0}{}",
        "// c\n{}",
    ];

    // Act
    let accepted: Vec<&str> = documents
        .into_iter()
        .filter(|content| JsonValue::parse(content).is_some())
        .collect();

    // Assert
    assert_eq!(accepted, Vec::<&str>::new());
}

#[test]
fn Should_RejectDocument_When_ItNestsTooDeeply() {
    // Arrange
    let deepest = format!("{}{}", "[".repeat(128), "]".repeat(128));
    let too_deep = format!("{}{}", "[".repeat(129), "]".repeat(129));

    // Act
    let actual = [deepest, too_deep].map(|content| JsonValue::parse(&content).is_some());

    // Assert
    assert_eq!(actual, [true, false]);
}
