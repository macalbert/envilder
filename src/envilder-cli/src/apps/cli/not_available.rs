//! The only place that knows what this build cannot do yet.

use super::output::Output;

pub enum Unavailable {
    PullAndPush,
    Exec,
    RemoteValidation,
    EnvFileComparison,
}

impl Unavailable {
    pub fn report(self, output: &mut Output) -> u8 {
        let (feature, exit_code) = match self {
            Self::PullAndPush => ("pulling and pushing secrets is", 1),
            Self::Exec => ("exec is", 125),
            Self::RemoteValidation => ("validate without --offline is", 1),
            Self::EnvFileComparison => ("validate --envfile is", 1),
        };
        let message = format!("error: {feature} not available in this build yet.");
        let message = output.palette.red(&message);
        output.error_line(&message);
        exit_code
    }
}
