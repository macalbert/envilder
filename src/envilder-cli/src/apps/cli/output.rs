use std::io::{self, Write};

use super::style::Palette;

pub struct Streams<'a> {
    pub out: &'a mut dyn Write,
    pub err: &'a mut dyn Write,
}

/// Write failures are ignored unless a method returns them: a closed pipe must not turn into a panic.
pub struct Output<'a> {
    streams: Streams<'a>,
    pub palette: Palette,
}

impl<'a> Output<'a> {
    pub fn new(streams: Streams<'a>, palette: Palette) -> Self {
        Self { streams, palette }
    }

    pub fn write_out(&mut self, text: &str) {
        let _ = self.streams.out.write_all(text.as_bytes());
    }

    pub fn write_err(&mut self, text: &str) {
        let _ = self.streams.err.write_all(text.as_bytes());
    }

    pub fn deliver_error_line(&mut self, text: &str) -> io::Result<()> {
        writeln!(self.streams.err, "{text}")?;
        self.streams.err.flush()
    }

    pub fn flush(&mut self) {
        let _ = self.streams.out.flush();
        let _ = self.streams.err.flush();
    }

    pub fn line(&mut self, text: &str) {
        self.write_out(&format!("{text}\n"));
    }

    pub fn error_line(&mut self, text: &str) {
        self.write_err(&format!("{text}\n"));
    }
}
