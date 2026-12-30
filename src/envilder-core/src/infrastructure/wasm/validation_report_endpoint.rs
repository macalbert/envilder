use super::document_fields::{items, lossy_text, optional_text, owned_text};
use super::json_endpoint::respond_with_document;
use crate::domain::env_file_comparison::{EnvFileDuplicate, EnvFileKeyComparison, EnvValueStatus};
use crate::domain::json_document::JsonValue;
use crate::domain::map_file_validator::MapFileViolation;
use crate::domain::secret_existence::SecretExistenceStatus;
use crate::domain::validation_report::{
    CheckedEnvFile, CheckedKeys, CheckedMapFile, CheckedValue, RemoteKeyCheck, ValidationResults,
    validation_report,
};

/// Read and written as a document: paths and reasons may hold half a
/// surrogate pair, which the report keeps escaped. The report is wrapped
/// because its own `error` field would read as a failed call.
pub fn respond(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        read_results(document)
            .map(|results| JsonValue::from([("report", validation_report(&results))]))
    })
}

fn read_results(document: &JsonValue) -> Option<ValidationResults> {
    let JsonValue::Bool(offline) = *document.get("offline")? else {
        return None;
    };
    Some(ValidationResults {
        offline,
        map_file: optional(document, "mapFile", read_map_file)?,
        keys: optional(document, "keys", read_keys)?,
        env_file: optional(document, "envFile", read_env_file)?,
        values: optional(document, "values", |_| list(document, "values", read_value))?
            .unwrap_or_default(),
        error: optional_text(document, "error")?,
    })
}

fn optional<Section>(
    document: &JsonValue,
    field: &str,
    read: impl FnOnce(&JsonValue) -> Option<Section>,
) -> Option<Option<Section>> {
    match document.get(field) {
        Some(section) => read(section).map(Some),
        None => Some(None),
    }
}

fn list<Item>(
    document: &JsonValue,
    field: &str,
    read: impl Fn(&JsonValue) -> Option<Item>,
) -> Option<Vec<Item>> {
    items(document, field)?.iter().map(read).collect()
}

fn read_map_file(map_file: &JsonValue) -> Option<CheckedMapFile> {
    Some(CheckedMapFile {
        path: owned_text(map_file, "path")?,
        violations: list(map_file, "violations", |violation| {
            Some(MapFileViolation::new(
                lossy_text(violation, "key")?,
                lossy_text(violation, "message")?,
            ))
        })?,
    })
}

fn read_keys(keys: &JsonValue) -> Option<CheckedKeys> {
    Some(CheckedKeys {
        provider: owned_text(keys, "provider")?,
        checks: list(keys, "checks", read_check)?,
    })
}

fn read_check(check: &JsonValue) -> Option<RemoteKeyCheck> {
    let status = match lossy_text(check, "status")?.as_str() {
        "exists" => SecretExistenceStatus::Exists,
        "missing" => SecretExistenceStatus::Missing,
        "access_denied" => SecretExistenceStatus::AccessDenied,
        "authentication_failed" => SecretExistenceStatus::AuthenticationFailed,
        "provider_error" => SecretExistenceStatus::ProviderError,
        _ => return None,
    };
    Some(RemoteKeyCheck {
        variable: owned_text(check, "variable")?,
        path: owned_text(check, "path")?,
        status,
        reason: optional_text(check, "reason")?,
    })
}

fn read_env_file(env_file: &JsonValue) -> Option<CheckedEnvFile> {
    let comparison = env_file.get("comparison")?;
    Some(CheckedEnvFile {
        path: owned_text(env_file, "path")?,
        comparison: EnvFileKeyComparison {
            present: names(comparison, "present")?,
            missing: names(comparison, "missing")?,
            undeclared: names(comparison, "undeclared")?,
            duplicates: list(comparison, "duplicates", read_duplicate)?,
        },
    })
}

fn names(comparison: &JsonValue, field: &str) -> Option<Vec<String>> {
    list(comparison, field, |name| {
        let JsonValue::Text(name) = name else {
            return None;
        };
        Some(String::from_utf16_lossy(name))
    })
}

fn read_duplicate(duplicate: &JsonValue) -> Option<EnvFileDuplicate> {
    let JsonValue::Number(count) = *duplicate.get("count")? else {
        return None;
    };
    Some(EnvFileDuplicate {
        key: lossy_text(duplicate, "key")?,
        count: count as usize,
    })
}

fn read_value(value: &JsonValue) -> Option<CheckedValue> {
    let status = match lossy_text(value, "status")?.as_str() {
        "matches" => EnvValueStatus::Matches,
        "differs" => EnvValueStatus::Differs,
        "unreadable" => EnvValueStatus::Unreadable,
        _ => return None,
    };
    Some(CheckedValue {
        variable: owned_text(value, "variable")?,
        status,
        reason: optional_text(value, "reason")?,
    })
}
