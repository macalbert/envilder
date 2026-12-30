use std::io;
use std::path::PathBuf;
use std::process::{Command, Stdio};

use crate::domain::ports::sso_login::{LoginOutcome, LoginOutput, SsoLogin};

/// `aws sso login`, through the AWS CLI of the machine.
pub struct AwsCliLogin {
    program: PathBuf,
}

impl AwsCliLogin {
    pub fn of(program: PathBuf) -> Self {
        Self { program }
    }
}

impl SsoLogin for AwsCliLogin {
    fn login(&self, profile: Option<&str>, output: LoginOutput) -> LoginOutcome {
        let mut command = Command::new(&self.program);
        command.args(["sso", "login"]);
        if let Some(profile) = profile {
            command.args(["--profile", profile]);
        }
        if output == LoginOutput::Stderr {
            command.stdout(Stdio::from(io::stderr()));
        }
        match command.status() {
            Ok(status) if status.success() => LoginOutcome::Succeeded,
            Err(error) if error.kind() == io::ErrorKind::NotFound => LoginOutcome::CliNotFound,
            Ok(_) | Err(_) => LoginOutcome::Failed,
        }
    }
}
