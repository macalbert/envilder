pub trait Console {
    fn stdin_is_terminal(&self) -> bool;

    fn stderr_is_terminal(&self) -> bool;

    fn read_answer(&self) -> String;
}
