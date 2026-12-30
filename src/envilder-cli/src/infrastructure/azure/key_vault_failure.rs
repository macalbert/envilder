use std::error::Error as _;

use azure_core::Error;
use azure_core::error::ErrorKind;
use azure_core::http::StatusCode;
use envilder_core::domain::secret_existence::SecretExistenceStatus;

use crate::domain::ports::secret_provider::SecretExistence;

pub fn is_not_found(error: &Error) -> bool {
    error.http_status() == Some(StatusCode::NotFound)
}

/// The message Key Vault or the credential gave.
pub fn reason(error: &Error) -> String {
    let ErrorKind::HttpResponse {
        status,
        raw_response,
        ..
    } = error.kind()
    else {
        return root_cause(error);
    };
    let body = raw_response
        .as_ref()
        .map(|it| String::from_utf8_lossy(it.body()).into_owned())
        .unwrap_or_default();
    service_message(&body)
        .or_else(|| Some(body).filter(|it| !it.is_empty()))
        .unwrap_or_else(|| format!("Unexpected status code: {}", u16::from(*status)))
}

/// The Node.js pager names only the status of a refused listing.
pub fn listing_failure(error: &Error) -> SecretExistence {
    let refused = error.http_status().map(|status| {
        format!(
            "Pagination failed with unexpected statusCode {}",
            u16::from(status)
        )
    });
    SecretExistence {
        status: status_of(error),
        reason: Some(refused.unwrap_or_else(|| reason(error))),
    }
}

fn status_of(error: &Error) -> SecretExistenceStatus {
    if matches!(error.kind(), ErrorKind::Credential) {
        return SecretExistenceStatus::AuthenticationFailed;
    }
    match error.http_status() {
        Some(StatusCode::Forbidden) => SecretExistenceStatus::AccessDenied,
        Some(StatusCode::Unauthorized) => SecretExistenceStatus::AuthenticationFailed,
        _ => SecretExistenceStatus::ProviderError,
    }
}

fn service_message(body: &str) -> Option<String> {
    let document: serde_json::Value = serde_json::from_str(body).ok()?;
    let message = document["error"]["message"].as_str()?;
    Some(message.to_owned()).filter(|it| !it.is_empty())
}

/// The SDK wraps what went wrong: the innermost error is the one that says it.
fn root_cause(error: &Error) -> String {
    let Some(mut cause) = error.source() else {
        return error.to_string();
    };
    while let Some(source) = cause.source() {
        cause = source;
    }
    cause.to_string()
}
