use serde::{Deserialize, Serialize};

use super::json_endpoint::{respond_with, respond_with_document};
use crate::domain::env_file::EnvFileEntry;
use crate::domain::env_file_comparison::{
    EnvValueStatus, RemoteReading, compare_env_file_keys, compare_env_value,
    summarize_env_file_failures, summarize_value_failures,
};
use crate::domain::json_document::JsonValue;

#[derive(Deserialize)]
struct KeyComparisonRequest {
    declared: Vec<String>,
    assigned: Vec<String>,
}

#[derive(Serialize)]
struct KeyComparisonResponse {
    present: Vec<String>,
    missing: Vec<String>,
    undeclared: Vec<String>,
    duplicates: Vec<Duplicate>,
}

#[derive(Serialize)]
struct Duplicate {
    key: String,
    count: usize,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct KeySummaryRequest {
    missing: usize,
    duplicated: usize,
    env_file_name: String,
}

#[derive(Deserialize)]
struct ValueSummaryRequest {
    statuses: Vec<Status>,
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
enum Status {
    Matches,
    Differs,
    Unreadable,
}

#[derive(Serialize)]
struct Summary {
    summary: String,
}

pub fn respond_with_key_comparison(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: KeyComparisonRequest| {
        let comparison = compare_env_file_keys(&request.declared, &request.assigned);
        KeyComparisonResponse {
            present: comparison.present,
            missing: comparison.missing,
            undeclared: comparison.undeclared,
            duplicates: comparison
                .duplicates
                .into_iter()
                .map(|duplicate| Duplicate {
                    key: duplicate.key,
                    count: duplicate.count,
                })
                .collect(),
        }
    })
}

pub fn respond_with_key_summary(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: KeySummaryRequest| Summary {
        summary: summarize_env_file_failures(
            request.missing,
            request.duplicated,
            &request.env_file_name,
        ),
    })
}

pub fn respond_with_value_summary(request: &[u8]) -> Vec<u8> {
    respond_with(request, |request: ValueSummaryRequest| {
        let statuses: Vec<EnvValueStatus> = request
            .statuses
            .into_iter()
            .map(|status| match status {
                Status::Matches => EnvValueStatus::Matches,
                Status::Differs => EnvValueStatus::Differs,
                Status::Unreadable => EnvValueStatus::Unreadable,
            })
            .collect();
        Summary {
            summary: summarize_value_failures(&statuses),
        }
    })
}

/// Read as a document: values may hold half a surrogate pair.
pub fn respond_with_value_checks(request: &[u8]) -> Vec<u8> {
    respond_with_document(request, |document| {
        let entries = items(document, "entries")?
            .iter()
            .map(read_entry)
            .collect::<Option<Vec<_>>>()?;
        let checks = items(document, "readings")?
            .iter()
            .map(|reading| check(&entries, reading))
            .collect::<Option<Vec<_>>>()?;
        Some(JsonValue::from([("checks", JsonValue::Array(checks))]))
    })
}

fn check(entries: &[EnvFileEntry], reading: &JsonValue) -> Option<JsonValue> {
    let variable = text(reading, "variable")?;
    let remote = read_remote(reading.get("remote")?)?;
    let comparison = compare_env_value(entries, &String::from_utf16_lossy(variable), &remote);
    let status = match comparison.status {
        EnvValueStatus::Matches => "matches",
        EnvValueStatus::Differs => "differs",
        EnvValueStatus::Unreadable => "unreadable",
    };
    let mut check = vec![
        ("variable", reading.get("variable")?.clone()),
        ("path", reading.get("path")?.clone()),
        ("status", status.into()),
    ];
    check.extend(
        comparison
            .reason
            .map(|reason| ("reason", JsonValue::Text(reason))),
    );
    Some(JsonValue::object(check))
}

fn read_entry(entry: &JsonValue) -> Option<EnvFileEntry> {
    Some(EnvFileEntry {
        key: String::from_utf16_lossy(text(entry, "key")?),
        value: text(entry, "value")?.to_vec(),
    })
}

fn read_remote(remote: &JsonValue) -> Option<RemoteReading> {
    match String::from_utf16_lossy(text(remote, "status")?).as_str() {
        "read" => Some(RemoteReading::Read(text(remote, "value")?.to_vec())),
        "absent" => Some(RemoteReading::Absent),
        "failed" => Some(RemoteReading::Failed(text(remote, "reason")?.to_vec())),
        _ => None,
    }
}

fn items<'a>(document: &'a JsonValue, field: &str) -> Option<&'a [JsonValue]> {
    let JsonValue::Array(items) = document.get(field)? else {
        return None;
    };
    Some(items)
}

fn text<'a>(document: &'a JsonValue, field: &str) -> Option<&'a [u16]> {
    let JsonValue::Text(text) = document.get(field)? else {
        return None;
    };
    Some(text)
}
