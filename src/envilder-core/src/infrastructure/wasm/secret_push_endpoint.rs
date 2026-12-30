use super::document_fields::{items, optional_text, owned_text};
use super::json_endpoint::respond_with_document;
use crate::domain::json_document::JsonValue;
use crate::domain::secret_push::{PushCandidate, SecretPush, plan_secret_push};

/// The response never carries a value: the host reads it by variable.
pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        let candidates = items(document, "variables")?
            .iter()
            .map(read_candidate)
            .collect::<Option<Vec<_>>>()?;
        let plan = plan_secret_push(&candidates);
        let mut response = vec![("warnings", texts(plan.warnings))];
        let secrets = match plan.secrets {
            Ok(secrets) => secrets,
            Err(conflict) => {
                response.push(("conflict", JsonValue::Text(conflict)));
                Vec::new()
            }
        };
        let secrets = secrets.into_iter().map(describe).collect();
        response.push(("secrets", JsonValue::Array(secrets)));
        Some(JsonValue::object(response))
    })
}

fn read_candidate(variable: &JsonValue) -> Option<PushCandidate> {
    Some(PushCandidate {
        variable: owned_text(variable, "name")?,
        path: owned_text(variable, "path")?,
        value: optional_text(variable, "value")?,
    })
}

fn describe(secret: SecretPush) -> JsonValue {
    JsonValue::from([
        ("path", JsonValue::Text(secret.path)),
        ("variables", texts(secret.variables)),
    ])
}

fn texts(texts: Vec<Vec<u16>>) -> JsonValue {
    JsonValue::Array(texts.into_iter().map(JsonValue::Text).collect())
}
