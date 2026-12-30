use std::error::Error;

use aws_credential_types::provider::error::CredentialsError;
use aws_sdk_ssm::error::{ProvideErrorMetadata, SdkError};

use envilder_core::domain::secret_existence::SecretExistenceStatus;

use crate::domain::ports::secret_provider::{ProviderError, SecretExistence};

const EXPIRED_CODES: [&str; 2] = ["ExpiredToken", "ExpiredTokenException"];

const AUTHENTICATION_CODES: [&str; 4] = [
    "UnrecognizedClientException",
    "InvalidClientTokenId",
    "InvalidSignatureException",
    "IncompleteSignatureException",
];

/// Why a call to AWS, or getting the credentials for it, failed.
#[derive(Debug, Clone)]
pub struct AwsFailure {
    code: Option<String>,
    reason: String,
    is_authentication: bool,
    /// The profile whose SSO token is unusable, when that is why it failed.
    expired_session: Option<Option<String>>,
}

impl AwsFailure {
    pub fn of<E, R>(error: SdkError<E, R>) -> Self
    where
        E: ProvideErrorMetadata + Error + 'static,
        R: std::fmt::Debug + 'static,
    {
        let Some(service) = error.as_service_error() else {
            return Self {
                code: None,
                reason: root_cause(&error),
                is_authentication: false,
                expired_session: None,
            };
        };
        let code = service.code().map(str::to_owned);
        let reason = service
            .message()
            .filter(|message| !message.is_empty())
            .map(str::to_owned)
            .or_else(|| code.clone())
            .unwrap_or_else(|| "unknown error".to_owned());
        let is_authentication = code
            .as_deref()
            .is_some_and(|code| AUTHENTICATION_CODES.contains(&code));
        Self {
            code,
            reason,
            is_authentication,
            expired_session: None,
        }
    }

    pub fn of_credentials(error: &CredentialsError, profile: Option<&str>) -> Self {
        let reason = match error {
            CredentialsError::CredentialsNotLoaded(_) => {
                "Could not load credentials from any providers".to_owned()
            }
            _ => root_cause(error),
        };
        Self {
            code: None,
            reason,
            is_authentication: true,
            expired_session: is_sso_token_failure(error).then(|| profile.map(str::to_owned)),
        }
    }

    pub fn has_code(&self, code: &str) -> bool {
        self.code.as_deref() == Some(code)
    }

    pub fn into_provider_error(self) -> ProviderError {
        if let Some(profile) = self.expired_session {
            return ProviderError::SsoSessionExpired { profile };
        }
        if self.is_expired() {
            return ProviderError::CredentialsExpired;
        }
        ProviderError::Failed(self.reason)
    }

    pub fn into_existence(self) -> Result<SecretExistence, ProviderError> {
        if self.is_expired() || self.expired_session.is_some() {
            return Err(self.into_provider_error());
        }
        let status = self.existence_status();
        Ok(SecretExistence {
            status,
            reason: Some(self.reason),
        })
    }

    fn existence_status(&self) -> SecretExistenceStatus {
        if self.has_code("AccessDeniedException") {
            return SecretExistenceStatus::AccessDenied;
        }
        if self.is_authentication {
            return SecretExistenceStatus::AuthenticationFailed;
        }
        SecretExistenceStatus::ProviderError
    }

    fn is_expired(&self) -> bool {
        self.code
            .as_deref()
            .is_some_and(|code| EXPIRED_CODES.contains(&code))
    }
}

/// The SDK keeps its SSO token errors private, so their names are all there is
/// to recognise them by. A name that changes stops matching, and the failure is
/// reported as any other.
fn is_sso_token_failure(error: &(dyn Error + 'static)) -> bool {
    std::iter::successors(Some(error), |cause| (*cause).source()).any(|cause| {
        let shape = format!("{cause:?}");
        let is_missing_cache =
            shape.starts_with("IoError {") && shape.contains("sso") && shape.contains("cache");
        shape == "ExpiredToken" || shape.starts_with("FailedToLoadToken") || is_missing_cache
    })
}

/// The SDK wraps the cause in several layers that only name their own kind.
fn root_cause(error: &(dyn Error + 'static)) -> String {
    let mut cause = error;
    while let Some(source) = cause.source() {
        cause = source;
    }
    cause.to_string()
}
