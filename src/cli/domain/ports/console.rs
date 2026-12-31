use crate::domain::hidden_line::HiddenLineOutcome;

pub trait Console {
    fn stdin_is_terminal(&self) -> bool;

    fn stderr_is_terminal(&self) -> bool;

    fn read_answer(&self) -> String;

    /// Calls `ask` once what is typed no longer shows.
    fn read_hidden_line(&self, ask: &mut dyn FnMut()) -> HiddenLineOutcome;
}
