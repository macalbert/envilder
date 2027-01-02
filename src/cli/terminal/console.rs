use std::io::{self, IsTerminal};

use super::hidden_line::{HiddenLine, HiddenLineOutcome};

pub trait Console {
    fn stdin_is_terminal(&self) -> bool;

    fn stderr_is_terminal(&self) -> bool;

    fn read_answer(&self) -> String;

    /// Calls `ask` once what is typed no longer shows.
    fn read_hidden_line(&self, ask: &mut dyn FnMut()) -> HiddenLineOutcome;
}

#[cfg(unix)]
#[path = "unix_keyboard.rs"]
mod keyboard;
#[cfg(windows)]
#[path = "windows_keyboard.rs"]
mod keyboard;

pub struct TerminalConsole;

impl Console for TerminalConsole {
    fn stdin_is_terminal(&self) -> bool {
        io::stdin().is_terminal()
    }

    fn stderr_is_terminal(&self) -> bool {
        io::stderr().is_terminal()
    }

    fn read_answer(&self) -> String {
        let mut answer = String::new();
        if io::stdin().read_line(&mut answer).is_err() {
            return String::new();
        }
        answer
    }

    fn read_hidden_line(&self, ask: &mut dyn FnMut()) -> HiddenLineOutcome {
        type_hidden_line(ask).unwrap_or(HiddenLineOutcome::Cancelled)
    }
}

fn type_hidden_line(ask: &mut dyn FnMut()) -> io::Result<HiddenLineOutcome> {
    let mut keyboard = keyboard::Keyboard::open()?;
    ask();
    let mut line = HiddenLine::default();
    while line.outcome().is_none() {
        line.feed(&keyboard.read()?);
    }
    loop {
        let pasted = keyboard.read_pasted()?;
        if pasted.is_empty() {
            return Ok(line.outcome().unwrap_or(HiddenLineOutcome::Cancelled));
        }
        line.feed(&pasted);
    }
}
