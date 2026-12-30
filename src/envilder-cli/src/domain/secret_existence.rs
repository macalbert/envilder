#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum SecretExistenceStatus {
    Exists,
    Missing,
    AccessDenied,
    AuthenticationFailed,
    ProviderError,
}

impl SecretExistenceStatus {
    pub fn code(self) -> &'static str {
        match self {
            Self::Exists => "exists",
            Self::Missing => "missing",
            Self::AccessDenied => "access_denied",
            Self::AuthenticationFailed => "authentication_failed",
            Self::ProviderError => "provider_error",
        }
    }

    pub fn description(self) -> String {
        self.code().replace('_', " ")
    }
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct SecretExistence {
    pub status: SecretExistenceStatus,
    pub reason: Option<String>,
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct RemoteKeyCheck {
    pub variable: String,
    pub path: String,
    pub existence: SecretExistence,
}

pub fn summarize_failures(checks: &[RemoteKeyCheck]) -> String {
    use SecretExistenceStatus::{AccessDenied, AuthenticationFailed, Missing, ProviderError};
    [Missing, AccessDenied, AuthenticationFailed, ProviderError]
        .into_iter()
        .filter_map(|status| {
            let count = checks
                .iter()
                .filter(|check| check.existence.status == status)
                .count();
            (count > 0).then(|| format!("{count} {}", status.description()))
        })
        .collect::<Vec<_>>()
        .join(", ")
}
