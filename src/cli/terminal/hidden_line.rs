#[derive(Debug, Clone, PartialEq, Eq)]
pub enum HiddenLineOutcome {
    Value(String),
    Empty,
    MultipleLines,
    Cancelled,
}

#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
enum EscapeState {
    #[default]
    None,
    Started,
    Csi,
    SingleShift,
}

const CTRL_C: char = '\u{3}';
const CTRL_D: char = '\u{4}';
const BACKSPACE: char = '\u{8}';
const CTRL_U: char = '\u{15}';
const ESCAPE: char = '\u{1b}';
const DELETE: char = '\u{7f}';

/// The line a person types on a terminal in raw mode, where the keys that edit it arrive as
/// characters. It keeps reading after Enter to notice a paste with more lines, which would
/// otherwise be cut and reach the shell as commands.
#[derive(Default)]
pub struct HiddenLine {
    text: String,
    escape: EscapeState,
    is_submitted: bool,
    is_cancelled: bool,
    has_more_lines: bool,
}

impl HiddenLine {
    pub fn feed(&mut self, text: &str) {
        for character in text.chars() {
            self.accept(character);
        }
    }

    pub fn outcome(&self) -> Option<HiddenLineOutcome> {
        if self.is_cancelled {
            return Some(HiddenLineOutcome::Cancelled);
        }
        if !self.is_submitted {
            return None;
        }
        if self.has_more_lines {
            return Some(HiddenLineOutcome::MultipleLines);
        }
        if self.text.is_empty() {
            return Some(HiddenLineOutcome::Empty);
        }
        Some(HiddenLineOutcome::Value(self.text.clone()))
    }

    fn accept(&mut self, character: char) {
        if self.is_cancelled || self.belongs_to_escape(character) {
            return;
        }
        if character == CTRL_C {
            self.is_cancelled = true;
            return;
        }
        if self.is_submitted {
            self.has_more_lines |= !is_control(character) && !character.is_whitespace();
            return;
        }
        if is_control(character) {
            self.press(character);
            return;
        }
        self.text.push(character);
    }

    fn press(&mut self, key: char) {
        match key {
            '\r' | '\n' | CTRL_D => self.is_submitted = true,
            DELETE | BACKSPACE => {
                self.text.pop();
            }
            CTRL_U => self.text.clear(),
            _ => {}
        }
    }

    fn belongs_to_escape(&mut self, character: char) -> bool {
        if character == ESCAPE {
            self.escape = EscapeState::Started;
            return true;
        }
        let state = std::mem::take(&mut self.escape);
        if state == EscapeState::None || is_control(character) {
            return false;
        }
        self.escape = match (state, character) {
            (EscapeState::Started, '[') => EscapeState::Csi,
            (EscapeState::Started, 'O') => EscapeState::SingleShift,
            (EscapeState::Csi, ..'@') => EscapeState::Csi,
            _ => EscapeState::None,
        };
        true
    }
}

fn is_control(character: char) -> bool {
    (character < ' ' && character != '\t') || character == DELETE
}
