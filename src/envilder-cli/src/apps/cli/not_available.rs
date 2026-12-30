//! The only place that knows what this build cannot do yet.

use super::output::Output;

pub enum Unavailable {
    Azure,
}

impl Unavailable {
    pub fn message(&self) -> &'static str {
        match self {
            Self::Azure => "the azure provider is not available in this build yet.",
        }
    }

    pub fn report(self, output: &mut Output) -> u8 {
        let exit_code = match self {
            Self::Azure => 1,
        };
        let message = output.palette.red(&format!("error: {}", self.message()));
        output.error_line(&message);
        exit_code
    }
}
