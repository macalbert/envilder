use std::io;
use std::thread::sleep;
use std::time::{Duration, Instant};

use crossterm_winapi::{Console, ConsoleMode, Handle, InputRecord, KeyEventRecord};

const PROCESSED_INPUT: u32 = 0x0001;
const VIRTUAL_TERMINAL_INPUT: u32 = 0x0200;
const ALT_KEY: u16 = 0x12;
const PASTE_GAP: Duration = Duration::from_millis(100);
const POLL_INTERVAL: Duration = Duration::from_millis(10);

/// The console without Ctrl+C handling, given back when dropped. Input records are never echoed.
pub struct Keyboard {
    console: Console,
    mode: ConsoleMode,
    original: u32,
    pending: Vec<u16>,
}

impl Keyboard {
    pub fn open() -> io::Result<Self> {
        let mode = ConsoleMode::from(Handle::current_in_handle()?);
        let original = mode.mode()?;
        mode.set_mode(original & !(PROCESSED_INPUT | VIRTUAL_TERMINAL_INPUT))?;
        Ok(Self {
            console: Console::from(Handle::current_in_handle()?),
            mode,
            original,
            pending: Vec::new(),
        })
    }

    pub fn read(&mut self) -> io::Result<String> {
        let record = self.console.read_single_input_event()?;
        self.press(&record);
        Ok(self.take_text())
    }

    /// The rest of a paste, or nothing once no more keys arrive. A character cut at the end of
    /// the paste is still text, so it comes back as the replacement character.
    pub fn read_pasted(&mut self) -> io::Result<String> {
        let deadline = Instant::now() + PASTE_GAP;
        while Instant::now() < deadline {
            for record in self.console.read_console_input()? {
                self.press(&record);
            }
            let text = self.take_text();
            if !text.is_empty() {
                return Ok(text);
            }
            sleep(POLL_INTERVAL);
        }
        let cut = std::mem::take(&mut self.pending);
        Ok(String::from_utf16_lossy(&cut))
    }

    fn press(&mut self, record: &InputRecord) {
        let InputRecord::KeyEvent(key) = record else {
            return;
        };
        if key.u_char == 0 || !types_a_character(key) {
            return;
        }
        let presses = usize::from(key.repeat_count.max(1));
        self.pending
            .extend(std::iter::repeat_n(key.u_char, presses));
    }

    /// The first half of a character outside the basic plane stays pending.
    fn take_text(&mut self) -> String {
        let is_split = self
            .pending
            .last()
            .is_some_and(|unit| (0xD800..0xDC00).contains(unit));
        let complete = self.pending.len() - usize::from(is_split);
        let units: Vec<u16> = self.pending.drain(..complete).collect();
        String::from_utf16_lossy(&units)
    }
}

/// A character composed with Alt and the numeric keypad arrives when Alt is released.
fn types_a_character(key: &KeyEventRecord) -> bool {
    key.key_down || key.virtual_key_code == ALT_KEY
}

impl Drop for Keyboard {
    fn drop(&mut self) {
        let _ = self.mode.set_mode(self.original);
    }
}
