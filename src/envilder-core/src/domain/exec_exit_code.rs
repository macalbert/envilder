//! The exit codes of exec mode follow GNU `env` and `docker run`, so a caller
//! can tell an Envilder failure apart from the exit code of the child.

pub const ENVILDER_FAILURE: i64 = 125;
pub const COMMAND_NOT_EXECUTABLE: i64 = 126;
pub const COMMAND_NOT_FOUND: i64 = 127;

const SIGNAL_EXIT_BASE: i64 = 128;
const UNKNOWN_CHILD_FAILURE: i64 = 1;

/// How the child process ended.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum ChildExit {
    Code(i64),
    Signal(i64),
    Unknown,
}

pub fn exit_code_for_child(exit: ChildExit) -> i64 {
    match exit {
        ChildExit::Code(code) => code,
        ChildExit::Signal(number) => SIGNAL_EXIT_BASE + number,
        ChildExit::Unknown => UNKNOWN_CHILD_FAILURE,
    }
}
