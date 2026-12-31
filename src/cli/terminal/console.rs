use std::io::{self, IsTerminal};

pub trait Console {
    fn stdin_is_terminal(&self) -> bool;

    fn stderr_is_terminal(&self) -> bool;

    fn read_answer(&self) -> String;
}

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
}
