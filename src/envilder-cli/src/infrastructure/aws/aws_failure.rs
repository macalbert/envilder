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
        }
    }

    pub fn of_credentials(error: &CredentialsError) -> Self {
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
        }
    }

    pub fn has_code(&self, code: &str) -> bool {
        self.code.as_deref() == Some(code)
    }

    pub fn into_provider_error(self) -> ProviderError {
        if self.is_expired() {
            return ProviderError::CredentialsExpired;
        }
        ProviderError::Failed(self.reason)
    }

    pub fn into_existence(self) -> Result<SecretExistence, ProviderError> {
        if self.is_expired() {
            return Err(ProviderError::CredentialsExpired);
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

/// The SDK wraps the cause in several layers that only name their own kind.
fn root_cause(error: &(dyn Error + 'static)) -> String {
    let mut cause = error;
    while let Some(source) = cause.source() {
        cause = source;
    }
    cause.to_string()
}
