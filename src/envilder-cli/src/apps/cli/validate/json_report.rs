use envilder_core::domain::env_file_comparison::{
    EnvFileKeyComparison, EnvValueStatus, summarize_env_file_failures, summarize_value_failures,
};
use serde::Serialize;

use super::report::{CheckedMapFile, ValidationReport};
use crate::application::validate_env_file::compare_env_file_values::ValueCheck;
use crate::apps::cli::output::Output;
use crate::domain::secret_existence::{RemoteKeyCheck, summarize_failures};

/// Collects the results and prints them as one document at the end, so
/// everything else goes to stderr.
pub struct JsonReport {
    offline: bool,
    map_file: Option<MapFileDocument>,
    keys: Option<(Vec<RemoteKeyCheck>, String)>,
    env_file: Option<(String, EnvFileKeyComparison)>,
    values: Vec<ValueCheck>,
}

#[derive(Serialize)]
struct ValidationDocument<'a> {
    valid: bool,
    offline: bool,
    #[serde(rename = "mapFile", skip_serializing_if = "Option::is_none")]
    map_file: Option<&'a MapFileDocument>,
    #[serde(skip_serializing_if = "Option::is_none")]
    keys: Option<Vec<KeyDocument<'a>>>,
    #[serde(rename = "envFile", skip_serializing_if = "Option::is_none")]
    env_file: Option<EnvFileDocument<'a>>,
    #[serde(skip_serializing_if = "Option::is_none")]
    error: Option<ErrorDocument<'a>>,
}

#[derive(Serialize)]
struct MapFileDocument {
    path: String,
    valid: bool,
    errors: Vec<ViolationDocument>,
}

#[derive(Serialize)]
struct ViolationDocument {
    key: String,
    message: String,
}

#[derive(Serialize)]
struct KeyDocument<'a> {
    name: &'a str,
    provider: &'a str,
    path: &'a str,
    status: &'static str,
    #[serde(skip_serializing_if = "Option::is_none")]
    reason: Option<&'a str>,
}

#[derive(Serialize)]
struct EnvFileDocument<'a> {
    path: &'a str,
    valid: bool,
    keys: Vec<EnvKeyDocument<'a>>,
    duplicates: Vec<DuplicateDocument<'a>>,
    undeclared: &'a [String],
}

#[derive(Serialize)]
struct EnvKeyDocument<'a> {
    name: &'a str,
    status: &'static str,
    #[serde(skip_serializing_if = "Option::is_none")]
    value: Option<&'static str>,
    #[serde(skip_serializing_if = "Option::is_none")]
    reason: Option<String>,
}

#[derive(Serialize)]
struct DuplicateDocument<'a> {
    name: &'a str,
    count: usize,
}

#[derive(Serialize)]
struct ErrorDocument<'a> {
    message: &'a str,
}

impl JsonReport {
    pub fn new(offline: bool) -> Self {
        Self {
            offline,
            map_file: None,
            keys: None,
            env_file: None,
            values: Vec::new(),
        }
    }

    /// `error` is what stopped the run before every step finished.
    pub fn print(&self, output: &mut Output, error: Option<&str>) {
        let keys = self.keys.as_ref().map(|(checks, provider)| {
            checks
                .iter()
                .map(|check| KeyDocument {
                    name: &check.variable,
                    provider,
                    path: &check.path,
                    status: check.existence.status.code(),
                    reason: check.existence.reason.as_deref(),
                })
                .collect()
        });
        let env_file = self
            .env_file
            .as_ref()
            .map(|(path, comparison)| self.env_file_document(path, comparison));
        let is_remote_valid = self
            .keys
            .as_ref()
            .is_none_or(|(checks, _)| summarize_failures(checks).is_empty());
        let document = ValidationDocument {
            valid: error.is_none()
                && self.map_file.as_ref().is_some_and(|it| it.valid)
                && is_remote_valid
                && env_file.as_ref().is_none_or(|it| it.valid),
            offline: self.offline,
            map_file: self.map_file.as_ref(),
            keys,
            env_file,
            error: error.map(|message| ErrorDocument { message }),
        };
        let json = serde_json::to_string_pretty(&document).expect("the document is serializable");
        output.line(&json);
    }

    fn env_file_document<'a>(
        &'a self,
        path: &'a str,
        comparison: &'a EnvFileKeyComparison,
    ) -> EnvFileDocument<'a> {
        let statuses: Vec<EnvValueStatus> =
            self.values.iter().map(|it| it.comparison.status).collect();
        let key_failures = summarize_env_file_failures(
            comparison.missing.len(),
            comparison.duplicates.len(),
            path,
        );
        let present = comparison.present.iter().map(|name| {
            let checked = self.values.iter().find(|it| it.variable == *name);
            EnvKeyDocument {
                name,
                status: "present",
                value: checked.map(|it| value_code(it.comparison.status)),
                reason: checked
                    .and_then(|it| it.comparison.reason.as_ref())
                    .map(|it| String::from_utf16_lossy(it)),
            }
        });
        let missing = comparison.missing.iter().map(|name| EnvKeyDocument {
            name,
            status: "missing",
            value: None,
            reason: None,
        });
        EnvFileDocument {
            path,
            valid: key_failures.is_empty() && summarize_value_failures(&statuses).is_empty(),
            keys: present.chain(missing).collect(),
            duplicates: comparison
                .duplicates
                .iter()
                .map(|it| DuplicateDocument {
                    name: &it.key,
                    count: it.count,
                })
                .collect(),
            undeclared: &comparison.undeclared,
        }
    }
}

fn value_code(status: EnvValueStatus) -> &'static str {
    match status {
        EnvValueStatus::Matches => "matches",
        EnvValueStatus::Differs => "differs",
        EnvValueStatus::Unreadable => "unreadable",
    }
}

impl ValidationReport for JsonReport {
    fn map_file_checked(&mut self, _output: &mut Output, checked: &CheckedMapFile) {
        self.map_file = Some(MapFileDocument {
            path: checked.path.clone(),
            valid: checked.violations.is_empty(),
            errors: checked
                .violations
                .iter()
                .map(|violation| ViolationDocument {
                    key: violation.key.clone(),
                    message: violation.message.clone(),
                })
                .collect(),
        });
    }

    fn env_file_checked(
        &mut self,
        _output: &mut Output,
        path: &str,
        comparison: &EnvFileKeyComparison,
    ) {
        self.env_file = Some((path.to_owned(), comparison.clone()));
    }

    fn remote_skipped(&mut self, _output: &mut Output) {}

    fn log(&mut self, output: &mut Output, message: &str) {
        output.error_line(message);
    }

    fn keys_checked(
        &mut self,
        _output: &mut Output,
        checks: &[RemoteKeyCheck],
        provider: &str,
        _source: &str,
    ) {
        self.keys = Some((checks.to_vec(), provider.to_owned()));
    }

    fn values_compared(&mut self, _output: &mut Output, checks: &[ValueCheck], _source: &str) {
        self.values = checks.to_vec();
    }

    fn failed(&mut self, _output: &mut Output, _failures: &str) {}
}
