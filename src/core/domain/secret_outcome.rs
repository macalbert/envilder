use crate::domain::secret_resolution::UnresolvedReason;

use super::envilder_error::EnvilderError;
use super::masked::masked_path;
use super::ports::secret_provider::ProviderError;
use super::utf16::units;

#[derive(Debug, Clone, PartialEq)]
pub enum SecretOutcome {
    Resolved {
        variable: String,
        value: String,
    },
    Unresolved {
        variable: String,
        path: String,
        reason: UnresolvedReason,
    },
    Failed(FetchFailure),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct FetchFailure {
    pub variable: String,
    pub masked_path: String,
    pub reason: String,
}

impl SecretOutcome {
    pub fn of(
        variable: &str,
        path: &str,
        fetched: Result<Option<String>, ProviderError>,
    ) -> Result<Self, EnvilderError> {
        let variable = variable.to_owned();
        let value = match fetched {
            Ok(value) => value,
            Err(ProviderError::CredentialsExpired) => {
                return Err(EnvilderError::ExpiredCredentials);
            }
            Err(ProviderError::SsoSessionExpired { profile }) => {
                return Err(EnvilderError::sso_session_expired(profile));
            }
            Err(ProviderError::Failed(reason) | ProviderError::Reported(reason)) => {
                return Ok(Self::Failed(FetchFailure {
                    variable,
                    masked_path: masked_path(path),
                    reason,
                }));
            }
        };
        if let Some(reason) = UnresolvedReason::of(value.as_deref().map(units).as_deref()) {
            return Ok(Self::Unresolved {
                variable,
                path: path.to_owned(),
                reason,
            });
        }
        Ok(Self::Resolved {
            variable,
            value: value.unwrap_or_default(),
        })
    }

    pub fn variable(&self) -> &str {
        match self {
            Self::Resolved { variable, .. } | Self::Unresolved { variable, .. } => variable,
            Self::Failed(failure) => &failure.variable,
        }
    }
}
