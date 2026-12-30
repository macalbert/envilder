use super::cli_error::CliError;
use super::ports::secret_provider::ProviderError;
use super::secret_mask::mask_secret_path;

/// What fetching one variable of the map file gave. A missing or empty secret
/// is skipped by a pull and compared as such by validate.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum SecretOutcome {
    Resolved { variable: String, value: String },
    NotFound { variable: String, path: String },
    Empty { variable: String, path: String },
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
        let path = path.to_owned();
        match fetched {
            Ok(None) => Ok(Self::NotFound { variable, path }),
            Ok(Some(value)) if value.is_empty() => Ok(Self::Empty { variable, path }),
            Ok(Some(value)) => Ok(Self::Resolved { variable, value }),
            Err(ProviderError::CredentialsExpired) => Err(CliError::ExpiredCredentials),
            Err(ProviderError::Failed(reason)) => Ok(Self::Failed(FetchFailure {
                variable,
                masked_path: mask_secret_path(&path),
                reason,
            })),
        }
    }

    pub fn variable(&self) -> &str {
        match self {
            Self::Resolved { variable, .. }
            | Self::NotFound { variable, .. }
            | Self::Empty { variable, .. } => variable,
            Self::Failed(failure) => &failure.variable,
        }
    }
}
