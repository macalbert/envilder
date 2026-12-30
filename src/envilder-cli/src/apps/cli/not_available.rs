//! The only place that knows what this build cannot do yet.

use super::output::Output;

pub enum Unavailable {
    PullAndPush,
    Exec,
    RemoteValidation,
    EnvFileComparison,
}

impl Unavailable {
    pub fn message(&self) -> &'static str {
        match self {
            Self::PullAndPush => "pulling and pushing secrets is not available in this build yet.",
            Self::Exec => "exec is not available in this build yet.",
            Self::RemoteValidation => {
                "validate without --offline is not available in this build yet."
            }
            Self::EnvFileComparison => "validate --envfile is not available in this build yet.",
        }
    }

    pub fn report(self, output: &mut Output) -> u8 {
        let exit_code = match self {
            Self::Exec => 125,
            Self::PullAndPush | Self::RemoteValidation | Self::EnvFileComparison => 1,
        };
        let message = output.palette.red(&format!("error: {}", self.message()));
        output.error_line(&message);
        exit_code
    }
}
