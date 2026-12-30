use serde::{Deserialize, Serialize};

use super::json_endpoint::respond_with;
use crate::domain::secret_existence::{SecretExistenceStatus, summarize_failures};

#[derive(Deserialize)]
struct Request {
    statuses: Vec<Status>,
}

#[derive(Deserialize, Clone, Copy)]
#[serde(rename_all = "snake_case")]
enum Status {
    Exists,
    Missing,
    AccessDenied,
    AuthenticationFailed,
    ProviderError,
}

impl From<Status> for SecretExistenceStatus {
    fn from(status: Status) -> Self {
        match status {
            Status::Exists => Self::Exists,
            Status::Missing => Self::Missing,
            Status::AccessDenied => Self::AccessDenied,
            Status::AuthenticationFailed => Self::AuthenticationFailed,
            Status::ProviderError => Self::ProviderError,
        }
    }
}

#[derive(Serialize)]
struct Response {
    descriptions: Vec<String>,
    summary: String,
}

pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with(request, |Request { statuses }| {
        let statuses: Vec<SecretExistenceStatus> = statuses.into_iter().map(Into::into).collect();
        Response {
            descriptions: statuses.iter().map(|status| status.description()).collect(),
            summary: summarize_failures(&statuses),
        }
    })
}
