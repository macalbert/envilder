use super::secret_outcome::FetchFailure;

const EXPIRED_CREDENTIALS: &str = "AWS credentials are expired or invalid. Your security token or SSO \
     session may have expired. Refresh your credentials and retry (for SSO, run: aws sso login).";

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum EnvilderError {
    InvalidArgument(String),
    EnvironmentFile(String),
    DependencyMissing(String),
    SecretOperation(String),
    ExpiredCredentials,
    SecretsFetch(Vec<FetchFailure>),
    CommandNotFound(String),
    CommandNotExecutable(String),
    ProcessStart(String),
    SsoSessionExpired {
        profile: Option<String>,
        message: String,
    },
}

impl EnvilderError {
    pub fn sso_session_expired(profile: Option<String>) -> Self {
        let message = match &profile {
            Some(name) => format!(
                "Your AWS SSO session for profile '{name}' could not be loaded or has expired. \
                 Run: aws sso login --profile {name} and then re-run this command."
            ),
            None => "Your AWS SSO session could not be loaded or has expired. Run: aws sso login \
                     and then re-run this command."
                .to_owned(),
        };
        Self::SsoSessionExpired { profile, message }
    }

    pub fn message(&self) -> &str {
        match self {
            Self::InvalidArgument(message)
            | Self::EnvironmentFile(message)
            | Self::DependencyMissing(message)
            | Self::SecretOperation(message)
            | Self::CommandNotFound(message)
            | Self::CommandNotExecutable(message)
            | Self::ProcessStart(message)
            | Self::SsoSessionExpired { message, .. } => message,
            Self::ExpiredCredentials => EXPIRED_CREDENTIALS,
            Self::SecretsFetch(_) => "Some secrets could not be fetched",
        }
    }
}
