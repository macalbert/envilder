/// Who is at the other end of the standard streams.
pub trait Console {
    fn stdin_is_terminal(&self) -> bool;

    fn stderr_is_terminal(&self) -> bool;

    /// The next line typed, empty when there is none.
    fn read_answer(&self) -> String;
}
