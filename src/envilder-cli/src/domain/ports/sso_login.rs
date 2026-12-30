/// Where the output of the sign-in goes.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LoginOutput {
    Inherit,
    /// Exec and reports keep stdout for something else.
    Stderr,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LoginOutcome {
    Succeeded,
    CliNotFound,
    Failed,
}

pub trait SsoLogin {
    fn login(&self, profile: Option<&str>, output: LoginOutput) -> LoginOutcome;
}
