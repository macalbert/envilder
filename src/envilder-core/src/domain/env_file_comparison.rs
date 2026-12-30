use std::collections::{HashMap, HashSet};

use super::env_file::EnvFileEntry;

/// A key assigned more than once in the env file.
#[derive(Debug, Clone, PartialEq)]
pub struct EnvFileDuplicate {
    pub key: String,
    pub count: usize,
}

/// How the keys of an env file line up with the variables a map file declares.
/// Missing and duplicated keys fail; undeclared ones only warn. `KEY=` counts
/// as present, keys are case sensitive and no value is kept.
#[derive(Debug, Clone, PartialEq)]
pub struct EnvFileKeyComparison {
    pub present: Vec<String>,
    pub missing: Vec<String>,
    pub undeclared: Vec<String>,
    pub duplicates: Vec<EnvFileDuplicate>,
}

#[derive(Debug, Clone, Copy, PartialEq)]
pub enum EnvValueStatus {
    Matches,
    Differs,
    Unreadable,
}

impl EnvValueStatus {
    pub fn code(self) -> &'static str {
        match self {
            Self::Matches => "matches",
            Self::Differs => "differs",
            Self::Unreadable => "unreadable",
        }
    }
}

/// What reading a variable from the provider gave.
#[derive(Debug, Clone, PartialEq)]
pub enum RemoteReading {
    Read(Vec<u16>),
    Absent,
    Failed(Vec<u16>),
}

/// The outcome for one variable. It never carries either value.
#[derive(Debug, Clone, PartialEq)]
pub struct EnvValueComparison {
    pub status: EnvValueStatus,
    pub reason: Option<Vec<u16>>,
}

pub fn compare_env_file_keys(declared: &[String], assigned: &[String]) -> EnvFileKeyComparison {
    let counts = count_in_order_of_appearance(assigned);
    let assigned: HashSet<&String> = assigned.iter().collect();
    let declared_keys: HashSet<&String> = declared.iter().collect();
    let (present, missing) = declared
        .iter()
        .cloned()
        .partition(|key| assigned.contains(key));
    EnvFileKeyComparison {
        present,
        missing,
        undeclared: counts
            .iter()
            .filter(|duplicate| !declared_keys.contains(&duplicate.key))
            .map(|duplicate| duplicate.key.clone())
            .collect(),
        duplicates: counts
            .into_iter()
            .filter(|duplicate| duplicate.count > 1)
            .collect(),
    }
}

fn count_in_order_of_appearance(keys: &[String]) -> Vec<EnvFileDuplicate> {
    let mut counts: Vec<EnvFileDuplicate> = Vec::new();
    let mut positions: HashMap<&str, usize> = HashMap::new();
    for key in keys {
        let position = *positions.entry(key).or_insert(counts.len());
        if position == counts.len() {
            counts.push(EnvFileDuplicate {
                key: key.clone(),
                count: 0,
            });
        }
        counts[position].count += 1;
    }
    counts
}

/// The last assignment of the variable is the one dotenv loads.
pub fn compare_env_value(
    entries: &[EnvFileEntry],
    variable: &str,
    remote: &RemoteReading,
) -> EnvValueComparison {
    match remote {
        RemoteReading::Absent => unreadable("not found".encode_utf16().collect()),
        RemoteReading::Failed(reason) => unreadable(reason.clone()),
        RemoteReading::Read(value) => compare_with_local(entries, variable, value),
    }
}

fn compare_with_local(
    entries: &[EnvFileEntry],
    variable: &str,
    remote: &[u16],
) -> EnvValueComparison {
    let local = entries.iter().rfind(|entry| entry.key == variable);
    let status = match local.is_some_and(|entry| entry.value == remote) {
        true => EnvValueStatus::Matches,
        false => EnvValueStatus::Differs,
    };
    EnvValueComparison {
        status,
        reason: None,
    }
}

fn unreadable(reason: Vec<u16>) -> EnvValueComparison {
    EnvValueComparison {
        status: EnvValueStatus::Unreadable,
        reason: Some(reason),
    }
}

/// What makes the env file fail; empty when only warnings remain.
pub fn summarize_env_file_failures(
    missing: usize,
    duplicated: usize,
    env_file_name: &str,
) -> String {
    join_failures([
        (missing > 0).then(|| format!("{missing} missing from {env_file_name}")),
        (duplicated > 0).then(|| format!("{duplicated} duplicated in {env_file_name}")),
    ])
}

/// The values that fail; empty when every compared value matches.
pub fn summarize_value_failures(statuses: &[EnvValueStatus]) -> String {
    let count = |wanted| statuses.iter().filter(|&&status| status == wanted).count();
    let differs = count(EnvValueStatus::Differs);
    let unreadable = count(EnvValueStatus::Unreadable);
    let verb = match differs {
        1 => "differs",
        _ => "differ",
    };
    join_failures([
        (differs > 0).then(|| format!("{differs} {verb}")),
        (unreadable > 0).then(|| format!("{unreadable} unreadable")),
    ])
}

fn join_failures(failures: [Option<String>; 2]) -> String {
    failures
        .into_iter()
        .flatten()
        .collect::<Vec<_>>()
        .join(", ")
}
