//! The document `envilder validate --format json` prints. It never carries a
//! secret value.

use std::collections::HashMap;

use super::env_file_comparison::{
    EnvFileKeyComparison, EnvValueStatus, summarize_env_file_failures, summarize_value_failures,
};
use super::json_document::JsonValue;
use super::map_file_validator::MapFileViolation;
use super::secret_existence::{SecretExistenceStatus, summarize_failures};

#[derive(Debug, Clone, PartialEq)]
pub struct CheckedMapFile {
    pub path: Vec<u16>,
    pub violations: Vec<MapFileViolation>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct RemoteKeyCheck {
    pub variable: Vec<u16>,
    pub path: Vec<u16>,
    pub status: SecretExistenceStatus,
    pub reason: Option<Vec<u16>>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct CheckedKeys {
    pub provider: Vec<u16>,
    pub checks: Vec<RemoteKeyCheck>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct CheckedEnvFile {
    pub path: Vec<u16>,
    pub comparison: EnvFileKeyComparison,
}

#[derive(Debug, Clone, PartialEq)]
pub struct CheckedValue {
    pub variable: Vec<u16>,
    pub status: EnvValueStatus,
    pub reason: Option<Vec<u16>>,
}

/// What each step found; a step that did not run is `None`.
#[derive(Debug, Clone, PartialEq)]
pub struct ValidationResults {
    pub offline: bool,
    pub map_file: Option<CheckedMapFile>,
    pub keys: Option<CheckedKeys>,
    pub env_file: Option<CheckedEnvFile>,
    pub values: Vec<CheckedValue>,
    /// What stopped the run before every step finished.
    pub error: Option<Vec<u16>>,
}

struct Section {
    valid: bool,
    document: JsonValue,
}

pub fn validation_report(results: &ValidationResults) -> JsonValue {
    let map_file = results.map_file.as_ref().map(map_file_section);
    let keys = results.keys.as_ref().map(keys_section);
    let env_file = results
        .env_file
        .as_ref()
        .map(|env_file| env_file_section(env_file, &results.values));
    let valid = results.error.is_none()
        && map_file.as_ref().is_some_and(|section| section.valid)
        && keys.as_ref().is_none_or(|section| section.valid)
        && env_file.as_ref().is_none_or(|section| section.valid);
    let error = results
        .error
        .as_ref()
        .map(|message| JsonValue::from([("message", text(message))]));

    let mut report = vec![
        ("valid", JsonValue::Bool(valid)),
        ("offline", JsonValue::Bool(results.offline)),
    ];
    let sections = [("mapFile", map_file), ("keys", keys), ("envFile", env_file)];
    report.extend(
        sections
            .into_iter()
            .filter_map(|(name, section)| Some((name, section?.document))),
    );
    report.extend(error.map(|error| ("error", error)));
    JsonValue::object(report)
}

fn map_file_section(map_file: &CheckedMapFile) -> Section {
    let valid = map_file.violations.is_empty();
    let errors = map_file.violations.iter().map(|violation| {
        JsonValue::from([
            ("key", violation.key.as_str().into()),
            ("message", violation.message.as_str().into()),
        ])
    });
    let document = JsonValue::from([
        ("path", text(&map_file.path)),
        ("valid", JsonValue::Bool(valid)),
        ("errors", JsonValue::Array(errors.collect())),
    ]);
    Section { valid, document }
}

fn keys_section(keys: &CheckedKeys) -> Section {
    let statuses: Vec<_> = keys.checks.iter().map(|check| check.status).collect();
    let checks = keys.checks.iter().map(|check| {
        let mut key = vec![
            ("name", text(&check.variable)),
            ("provider", text(&keys.provider)),
            ("path", text(&check.path)),
            ("status", check.status.code().into()),
        ];
        key.extend(check.reason.as_deref().map(|it| ("reason", text(it))));
        JsonValue::object(key)
    });
    Section {
        valid: summarize_failures(&statuses).is_empty(),
        document: JsonValue::Array(checks.collect()),
    }
}

fn env_file_section(env_file: &CheckedEnvFile, values: &[CheckedValue]) -> Section {
    let comparison = &env_file.comparison;
    let statuses: Vec<_> = values.iter().map(|value| value.status).collect();
    let file_name = String::from_utf16_lossy(&env_file.path);
    let valid = summarize_env_file_failures(
        comparison.missing.len(),
        comparison.duplicates.len(),
        &file_name,
    )
    .is_empty()
        && summarize_value_failures(&statuses).is_empty();
    let duplicates = comparison.duplicates.iter().map(|duplicate| {
        JsonValue::from([
            ("name", duplicate.key.as_str().into()),
            ("count", JsonValue::Number(duplicate.count as f64)),
        ])
    });
    let undeclared = comparison
        .undeclared
        .iter()
        .map(|name| name.as_str().into());
    let document = JsonValue::from([
        ("path", text(&env_file.path)),
        ("valid", JsonValue::Bool(valid)),
        ("keys", JsonValue::Array(env_file_keys(comparison, values))),
        ("duplicates", JsonValue::Array(duplicates.collect())),
        ("undeclared", JsonValue::Array(undeclared.collect())),
    ]);
    Section { valid, document }
}

fn env_file_keys(comparison: &EnvFileKeyComparison, values: &[CheckedValue]) -> Vec<JsonValue> {
    let values: HashMap<&[u16], &CheckedValue> = values
        .iter()
        .map(|value| (value.variable.as_slice(), value))
        .collect();
    let present = comparison.present.iter().map(|name| {
        let variable: Vec<u16> = name.encode_utf16().collect();
        let mut key = vec![("name", name.as_str().into()), ("status", "present".into())];
        if let Some(value) = values.get(variable.as_slice()) {
            key.push(("value", value.status.code().into()));
            key.extend(value.reason.as_deref().map(|it| ("reason", text(it))));
        }
        JsonValue::object(key)
    });
    let missing = comparison.missing.iter().map(|name| {
        JsonValue::from([("name", name.as_str().into()), ("status", "missing".into())])
    });
    present.chain(missing).collect()
}

fn text(units: &[u16]) -> JsonValue {
    JsonValue::Text(units.to_vec())
}
