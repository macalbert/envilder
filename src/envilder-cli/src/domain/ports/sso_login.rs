#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum LoginOutput {
    Inherit,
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
