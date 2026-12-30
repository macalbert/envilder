use super::secret_outcome::FetchFailure;

const EXPIRED_CREDENTIALS: &str = "AWS credentials are expired or invalid. Your security token or SSO \
     session may have expired. Refresh your credentials and retry (for SSO, run: aws sso login).";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum CliError {
    InvalidArgument(String),
    EnvironmentFile(String),
    DependencyMissing(String),
    SecretOperation(String),
    ExpiredCredentials,
    SecretsFetch(Vec<FetchFailure>),
}

impl CliError {
    pub fn message(&self) -> &str {
        match self {
            Self::InvalidArgument(message)
            | Self::EnvironmentFile(message)
            | Self::DependencyMissing(message)
            | Self::SecretOperation(message) => message,
            Self::ExpiredCredentials => EXPIRED_CREDENTIALS,
            Self::SecretsFetch(_) => "Some secrets could not be fetched",
        }
    }
}
