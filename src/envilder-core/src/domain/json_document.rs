use std::collections::HashMap;

use serde_json::Value;

const MAX_DEPTH: usize = 128;
const MAX_INDENT: usize = 10;
const MAX_ARRAY_INDEX: u32 = u32::MAX - 1;

/// As in JavaScript: UTF-16 text, double numbers and integer-like keys first.
#[derive(Debug, Clone, PartialEq)]
pub enum JsonValue {
    Null,
    Bool(bool),
    Number(f64),
    Text(Vec<u16>),
    Array(Vec<JsonValue>),
    Object(JsonObject),
}

#[derive(Debug, Clone, Default, PartialEq)]
pub struct JsonObject {
    entries: Vec<(Vec<u16>, JsonValue)>,
    positions: HashMap<Vec<u16>, usize>,
}

impl JsonObject {
    pub fn insert(&mut self, key: Vec<u16>, value: JsonValue) {
        if let Some(&position) = self.positions.get(&key) {
            self.entries[position].1 = value;
            return;
        }
        self.positions.insert(key.clone(), self.entries.len());
        self.entries.push((key, value));
    }

    pub fn get(&self, key: &str) -> Option<&JsonValue> {
        let position = self.positions.get(&utf16(key))?;
        Some(&self.entries[*position].1)
    }

    pub fn entries(&self) -> impl Iterator<Item = (&[u16], &JsonValue)> {
        self.entries
            .iter()
            .map(|(key, value)| (key.as_slice(), value))
    }

    fn entries_in_javascript_order(&self) -> Vec<(&[u16], &JsonValue)> {
        let mut ordered: Vec<_> = self.entries().collect();
        // Stable: the keys that are not indexes keep the order of the document.
        ordered.sort_by_key(|(key, _)| array_index(key).map_or((true, 0), |index| (false, index)));
        ordered
    }
}

impl<const N: usize> From<[(&str, JsonValue); N]> for JsonValue {
    fn from(entries: [(&str, JsonValue); N]) -> Self {
        JsonValue::object(entries)
    }
}

impl From<&str> for JsonValue {
    fn from(text: &str) -> Self {
        JsonValue::Text(utf16(text))
    }
}

impl From<&Value> for JsonValue {
    fn from(value: &Value) -> Self {
        match value {
            Value::Null => JsonValue::Null,
            Value::Bool(flag) => JsonValue::Bool(*flag),
            Value::Number(number) => JsonValue::Number(number.as_f64().unwrap_or(f64::NAN)),
            Value::String(text) => JsonValue::from(text.as_str()),
            Value::Array(items) => JsonValue::Array(items.iter().map(JsonValue::from).collect()),
            Value::Object(entries) => {
                let mut object = JsonObject::default();
                for (key, value) in entries {
                    object.insert(utf16(key), value.into());
                }
                JsonValue::Object(object)
            }
        }
    }
}

impl JsonValue {
    pub fn object<'a>(entries: impl IntoIterator<Item = (&'a str, JsonValue)>) -> Self {
        let mut object = JsonObject::default();
        for (key, value) in entries {
            object.insert(utf16(key), value);
        }
        JsonValue::Object(object)
    }

    pub fn parse(content: &str) -> Option<Self> {
        let mut parser = Parser {
            content,
            position: 0,
        };
        let value = parser.value(0)?;
        parser.skip_whitespace();
        (parser.position == content.len()).then_some(value)
    }

    pub fn get(&self, key: &str) -> Option<&JsonValue> {
        let JsonValue::Object(object) = self else {
            return None;
        };
        object.get(key)
    }

    pub fn is_truthy(&self) -> bool {
        match self {
            JsonValue::Null => false,
            JsonValue::Bool(flag) => *flag,
            JsonValue::Number(number) => *number != 0.0 && !number.is_nan(),
            JsonValue::Text(text) => !text.is_empty(),
            JsonValue::Array(_) | JsonValue::Object(_) => true,
        }
    }

    pub fn describe_type(&self) -> &'static str {
        match self {
            JsonValue::Null => "null",
            JsonValue::Bool(_) => "a boolean",
            JsonValue::Number(_) => "a number",
            JsonValue::Text(_) => "a string",
            JsonValue::Array(_) => "an array",
            JsonValue::Object(_) => "an object",
        }
    }

    pub fn to_compact_string(&self) -> String {
        self.write_with("", ["null", "null"])
    }

    /// JavaScript reads `1e400` back as infinity, where `JSON.stringify` writes `null`.
    pub fn to_lossless_string(&self) -> String {
        self.write_with("", ["1e400", "-1e400"])
    }

    pub fn to_pretty_string(&self, indent: &str) -> String {
        let indent: String = indent.chars().take(MAX_INDENT).collect();
        self.write_with(&indent, ["null", "null"])
    }

    fn write_with(&self, indent: &str, infinities: [&'static str; 2]) -> String {
        let mut output = String::new();
        Writer { indent, infinities }.write(&mut output, self, 0);
        output
    }
}

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}

pub(super) fn array_index(key: &[u16]) -> Option<u32> {
    let text = String::from_utf16(key).ok()?;
    let index: u32 = text.parse().ok()?;
    (index <= MAX_ARRAY_INDEX && index.to_string() == text).then_some(index)
}

struct Parser<'a> {
    content: &'a str,
    position: usize,
}

impl Parser<'_> {
    fn value(&mut self, depth: usize) -> Option<JsonValue> {
        self.skip_whitespace();
        match self.peek()? {
            b'{' => self.object(depth + 1),
            b'[' => self.array(depth + 1),
            b'"' => self.text().map(JsonValue::Text),
            b'-' | b'0'..=b'9' => self.number(),
            _ => self.literal(),
        }
    }

    fn object(&mut self, depth: usize) -> Option<JsonValue> {
        let mut object = JsonObject::default();
        self.members(depth, b'}', |parser| {
            parser.skip_whitespace();
            let key = parser.text()?;
            parser.skip_whitespace();
            parser.expect(b':')?;
            object.insert(key, parser.value(depth)?);
            Some(())
        })?;
        Some(JsonValue::Object(object))
    }

    fn array(&mut self, depth: usize) -> Option<JsonValue> {
        let mut items = Vec::new();
        self.members(depth, b']', |parser| {
            items.push(parser.value(depth)?);
            Some(())
        })?;
        Some(JsonValue::Array(items))
    }

    fn members(
        &mut self,
        depth: usize,
        closing: u8,
        mut read_member: impl FnMut(&mut Self) -> Option<()>,
    ) -> Option<()> {
        if depth > MAX_DEPTH {
            return None;
        }
        self.position += 1;
        self.skip_whitespace();
        if self.take(closing) {
            return Some(());
        }
        loop {
            read_member(self)?;
            self.skip_whitespace();
            if self.take(closing) {
                return Some(());
            }
            self.expect(b',')?;
        }
    }

    fn text(&mut self) -> Option<Vec<u16>> {
        self.expect(b'"')?;
        let mut text = Vec::new();
        loop {
            let character = self.next_character()?;
            match character {
                '"' => return Some(text),
                '\\' => text.push(self.escape()?),
                '\0'..='\u{1f}' => return None,
                _ => text.extend_from_slice(character.encode_utf16(&mut [0; 2])),
            }
        }
    }

    fn escape(&mut self) -> Option<u16> {
        let unit = match self.next_character()? {
            '"' => b'"',
            '\\' => b'\\',
            '/' => b'/',
            'b' => 0x08,
            'f' => 0x0c,
            'n' => b'\n',
            'r' => b'\r',
            't' => b'\t',
            'u' => return self.code_unit(),
            _ => return None,
        };
        Some(unit.into())
    }

    fn code_unit(&mut self) -> Option<u16> {
        let digits = self.content.get(self.position..self.position + 4)?;
        if !digits.bytes().all(|it| it.is_ascii_hexdigit()) {
            return None;
        }
        self.position += 4;
        u16::from_str_radix(digits, 16).ok()
    }

    fn number(&mut self) -> Option<JsonValue> {
        let start = self.position;
        self.take(b'-');
        if !self.take(b'0') {
            self.digits()?;
        }
        if self.take(b'.') {
            self.digits()?;
        }
        if self.take(b'e') || self.take(b'E') {
            let _sign = self.take(b'+') || self.take(b'-');
            self.digits()?;
        }
        let number = self.content[start..self.position].parse().ok()?;
        Some(JsonValue::Number(number))
    }

    fn digits(&mut self) -> Option<()> {
        let start = self.position;
        while self.peek().is_some_and(|it| it.is_ascii_digit()) {
            self.position += 1;
        }
        (self.position > start).then_some(())
    }

    fn literal(&mut self) -> Option<JsonValue> {
        let literals = [
            ("null", JsonValue::Null),
            ("true", JsonValue::Bool(true)),
            ("false", JsonValue::Bool(false)),
        ];
        let rest = &self.content[self.position..];
        let (word, value) = literals
            .into_iter()
            .find(|(word, _)| rest.starts_with(word))?;
        self.position += word.len();
        Some(value)
    }

    fn skip_whitespace(&mut self) {
        while matches!(self.peek(), Some(b' ' | b'\t' | b'\n' | b'\r')) {
            self.position += 1;
        }
    }

    fn peek(&self) -> Option<u8> {
        self.content.as_bytes().get(self.position).copied()
    }

    fn next_character(&mut self) -> Option<char> {
        let character = self.content[self.position..].chars().next()?;
        self.position += character.len_utf8();
        Some(character)
    }

    fn take(&mut self, expected: u8) -> bool {
        let found = self.peek() == Some(expected);
        if found {
            self.position += 1;
        }
        found
    }

    fn expect(&mut self, expected: u8) -> Option<()> {
        self.take(expected).then_some(())
    }
}

struct Writer<'a> {
    indent: &'a str,
    infinities: [&'static str; 2],
}

impl Writer<'_> {
    fn write(&self, output: &mut String, value: &JsonValue, depth: usize) {
        match value {
            JsonValue::Null => output.push_str("null"),
            JsonValue::Bool(flag) => output.push_str(&flag.to_string()),
            JsonValue::Number(number) => self.write_number(output, *number),
            JsonValue::Text(text) => write_text(output, text),
            JsonValue::Array(items) => {
                self.write_members(output, ['[', ']'], depth, items, |o, it| {
                    self.write(o, it, depth + 1)
                })
            }
            JsonValue::Object(object) => self.write_members(
                output,
                ['{', '}'],
                depth,
                &object.entries_in_javascript_order(),
                |o, (key, value)| {
                    write_text(o, key);
                    o.push_str(self.key_separator());
                    self.write(o, value, depth + 1);
                },
            ),
        }
    }

    fn write_number(&self, output: &mut String, number: f64) {
        if number.is_finite() {
            output.push_str(ryu_js::Buffer::new().format_finite(number));
            return;
        }
        output.push_str(self.infinities[usize::from(number < 0.0)]);
    }

    fn key_separator(&self) -> &'static str {
        match self.indent.is_empty() {
            true => ":",
            false => ": ",
        }
    }

    fn write_members<Member>(
        &self,
        output: &mut String,
        [opening, closing]: [char; 2],
        depth: usize,
        members: &[Member],
        write_member: impl Fn(&mut String, &Member),
    ) {
        output.push(opening);
        for (position, member) in members.iter().enumerate() {
            if position > 0 {
                output.push(',');
            }
            self.break_line(output, depth + 1);
            write_member(output, member);
        }
        if !members.is_empty() {
            self.break_line(output, depth);
        }
        output.push(closing);
    }

    fn break_line(&self, output: &mut String, depth: usize) {
        if self.indent.is_empty() {
            return;
        }
        output.push('\n');
        output.push_str(&self.indent.repeat(depth));
    }
}

fn write_text(output: &mut String, text: &[u16]) {
    output.push('"');
    for decoded in char::decode_utf16(text.iter().copied()) {
        match decoded {
            Ok(character) => write_character(output, character),
            Err(unpaired) => output.push_str(&format!("\\u{:04x}", unpaired.unpaired_surrogate())),
        }
    }
    output.push('"');
}

fn write_character(output: &mut String, character: char) {
    match character {
        '"' => output.push_str("\\\""),
        '\\' => output.push_str("\\\\"),
        '\u{8}' => output.push_str("\\b"),
        '\u{c}' => output.push_str("\\f"),
        '\n' => output.push_str("\\n"),
        '\r' => output.push_str("\\r"),
        '\t' => output.push_str("\\t"),
        '\0'..='\u{1f}' => output.push_str(&format!("\\u{:04x}", u32::from(character))),
        _ => output.push(character),
    }
}
