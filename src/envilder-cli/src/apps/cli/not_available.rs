//! The only place that knows what this build cannot do yet.

use super::command_line::commands::ENVILDER_FAILURE;
use super::output::Output;

pub enum Unavailable {
    Exec,
    Azure,
}

impl Unavailable {
    pub fn message(&self) -> &'static str {
        match self {
            Self::Exec => "exec is not available in this build yet.",
            Self::Azure => "the azure provider is not available in this build yet.",
        }
    }

    pub fn report(self, output: &mut Output) -> u8 {
        let exit_code = match self {
            Self::Exec => ENVILDER_FAILURE,
            Self::Azure => 1,
        };
        let message = output.palette.red(&format!("error: {}", self.message()));
        output.error_line(&message);
        exit_code
    }
}
