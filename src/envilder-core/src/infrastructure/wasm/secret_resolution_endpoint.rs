use super::document_fields::{lossy_text, text};
use super::json_endpoint::respond_with_document;
use crate::domain::json_document::JsonValue;
use crate::domain::secret_resolution::{UnresolvedReason, describe_unresolved_secret};

/// Read as a document: a path may hold half a surrogate pair.
pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        let reason = match lossy_text(document, "reason")?.as_str() {
            "not-found" => UnresolvedReason::NotFound,
            "empty" => UnresolvedReason::Empty,
            _ => return None,
        };
        let description = describe_unresolved_secret(text(document, "path")?, reason);
        Some(JsonValue::from([
            ("maskedPath", JsonValue::Text(description.masked_path)),
            ("failureReason", description.failure_reason.into()),
            ("skippedNote", JsonValue::Text(description.skipped_note)),
        ]))
    })
}
