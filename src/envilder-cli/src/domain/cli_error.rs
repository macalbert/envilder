#[derive(Debug, Clone, PartialEq, Eq)]
pub enum CliError {
    InvalidArgument(String),
    EnvironmentFile(String),
}

impl CliError {
    pub fn message(&self) -> &str {
        match self {
            Self::InvalidArgument(message) | Self::EnvironmentFile(message) => message,
        }
    }
}
