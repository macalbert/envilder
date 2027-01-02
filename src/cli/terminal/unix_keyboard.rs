use std::io;
use std::str;

use rustix::io::{read, retry_on_intr};
use rustix::stdio::stdin;
use rustix::termios::{OptionalActions, SpecialCodeIndex, Termios, tcgetattr, tcsetattr};

const PASTE_GAP_TENTHS: u8 = 1;
const CHUNK_SIZE: usize = 4096;

/// The terminal in raw mode, given back when dropped.
pub struct Keyboard {
    original: Termios,
    pending: Vec<u8>,
}

impl Keyboard {
    pub fn open() -> io::Result<Self> {
        let keyboard = Self {
            original: tcgetattr(stdin())?,
            pending: Vec::new(),
        };
        keyboard.wait_for(1, 0)?;
        Ok(keyboard)
    }

    pub fn read(&mut self) -> io::Result<String> {
        if self.fill()? == 0 {
            return Err(io::ErrorKind::UnexpectedEof.into());
        }
        Ok(self.take_text())
    }

    /// The rest of a paste, or nothing once no more keys arrive. A character cut at the end of
    /// the paste is still text, so it comes back as the replacement character.
    pub fn read_pasted(&mut self) -> io::Result<String> {
        self.wait_for(0, PASTE_GAP_TENTHS)?;
        while self.fill()? > 0 {
            let text = self.take_text();
            if !text.is_empty() {
                return Ok(text);
            }
        }
        let cut = std::mem::take(&mut self.pending);
        Ok(String::from_utf8_lossy(&cut).into_owned())
    }

    fn wait_for(&self, bytes: u8, tenths: u8) -> io::Result<()> {
        let mut raw = self.original.clone();
        raw.make_raw();
        raw.special_codes[SpecialCodeIndex::VMIN] = bytes;
        raw.special_codes[SpecialCodeIndex::VTIME] = tenths;
        tcsetattr(stdin(), OptionalActions::Now, &raw)?;
        Ok(())
    }

    fn fill(&mut self) -> io::Result<usize> {
        let mut chunk = [0; CHUNK_SIZE];
        let count = retry_on_intr(|| read(stdin(), &mut chunk))?;
        self.pending.extend_from_slice(&chunk[..count]);
        Ok(count)
    }

    /// A character whose bytes have not all arrived stays pending.
    fn take_text(&mut self) -> String {
        let complete = match str::from_utf8(&self.pending) {
            Err(error) if error.error_len().is_none() => error.valid_up_to(),
            _ => self.pending.len(),
        };
        let bytes: Vec<u8> = self.pending.drain(..complete).collect();
        String::from_utf8_lossy(&bytes).into_owned()
    }
}

impl Drop for Keyboard {
    fn drop(&mut self) {
        let _ = tcsetattr(stdin(), OptionalActions::Now, &self.original);
    }
}
