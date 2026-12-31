use envilder_core::application::validate_env_file::compare_env_file_values::ValueCheck;
use envilder_core::domain::env_file_comparison::EnvFileKeyComparison;
use envilder_core::domain::utf16::units;
use envilder_core::domain::validation_report::{
    CheckedEnvFile, CheckedKeys, CheckedMapFile, CheckedValue, RemoteKeyCheck, ValidationResults,
    validation_report,
};

use super::ValidationReport;
use crate::terminal::output::Output;

pub struct JsonReport {
    results: ValidationResults,
}

impl JsonReport {
    pub fn new(offline: bool) -> Self {
        Self {
            results: ValidationResults {
                offline,
                map_file: None,
                keys: None,
                env_file: None,
                values: Vec::new(),
                error: None,
            },
        }
    }

    pub fn print(mut self, output: &mut Output, error: Option<&str>) {
        self.results.error = error.map(units);
        output.line(&validation_report(&self.results).to_pretty_string("  "));
    }
}

impl ValidationReport for JsonReport {
    fn map_file_checked(&mut self, _output: &mut Output, checked: &CheckedMapFile) {
        self.results.map_file = Some(checked.clone());
    }

    fn env_file_checked(
        &mut self,
        _output: &mut Output,
        path: &str,
        comparison: &EnvFileKeyComparison,
    ) {
        self.results.env_file = Some(CheckedEnvFile {
            path: units(path),
            comparison: comparison.clone(),
        });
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
        self.results.keys = Some(CheckedKeys {
            provider: units(provider),
            checks: checks.to_vec(),
        });
    }

    fn values_compared(&mut self, _output: &mut Output, checks: &[ValueCheck], _source: &str) {
        self.results.values = checks
            .iter()
            .map(|check| CheckedValue {
                variable: units(&check.variable),
                status: check.comparison.status,
                reason: check.comparison.reason.clone(),
            })
            .collect();
    }

    fn failed(&mut self, _output: &mut Output, _failures: &str) {}
}
