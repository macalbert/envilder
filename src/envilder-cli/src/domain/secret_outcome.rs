use envilder_core::domain::secret_resolution::UnresolvedReason;

use super::cli_error::CliError;
use super::masked::masked_path;
use super::ports::secret_provider::ProviderError;
use super::utf16::units;

/// What fetching one variable of the map file gave. A missing or empty secret
/// is skipped by a pull and compared as such by validate.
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

/// A secret that could not be fetched. The path is already masked.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct FetchFailure {
    pub variable: String,
    pub masked_path: String,
    pub reason: String,
}

impl SecretOutcome {
    /// Expired credentials are not an outcome of one secret: they stop the run.
    pub fn of(
        variable: &str,
        path: &str,
        fetched: Result<Option<String>, ProviderError>,
    ) -> Result<Self, CliError> {
        let variable = variable.to_owned();
        let value = match fetched {
            Ok(value) => value,
            Err(ProviderError::CredentialsExpired) => return Err(CliError::ExpiredCredentials),
            Err(ProviderError::SsoSessionExpired { profile }) => {
                return Err(CliError::sso_session_expired(profile));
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
