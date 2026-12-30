/// Whether a declared secret can be resolved, checked without reading it.
#[derive(Debug, Clone, Copy, PartialEq)]
pub enum SecretExistenceStatus {
    Exists,
    Missing,
    AccessDenied,
    AuthenticationFailed,
    ProviderError,
}

const FAILING_STATUSES: [SecretExistenceStatus; 4] = [
    SecretExistenceStatus::Missing,
    SecretExistenceStatus::AccessDenied,
    SecretExistenceStatus::AuthenticationFailed,
    SecretExistenceStatus::ProviderError,
];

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

/// The failures counted by status; empty when every secret exists.
pub fn summarize_failures(statuses: &[SecretExistenceStatus]) -> String {
    FAILING_STATUSES
        .into_iter()
        .filter_map(|status| {
            let count = statuses.iter().filter(|&&it| it == status).count();
            (count > 0).then(|| format!("{count} {}", status.description()))
        })
        .collect::<Vec<_>>()
        .join(", ")
}
