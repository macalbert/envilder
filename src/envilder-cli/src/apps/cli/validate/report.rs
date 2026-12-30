use envilder_core::domain::env_file_comparison::EnvFileKeyComparison;
use envilder_core::domain::validation_report::{CheckedMapFile, RemoteKeyCheck};

use crate::application::validate_env_file::compare_env_file_values::ValueCheck;
use crate::apps::cli::output::Output;

/// Where each step of a validation is reported.
pub trait ValidationReport {
    fn map_file_checked(&mut self, output: &mut Output, checked: &CheckedMapFile);
    fn env_file_checked(
        &mut self,
        output: &mut Output,
        path: &str,
        comparison: &EnvFileKeyComparison,
    );
    fn remote_skipped(&mut self, output: &mut Output);
    fn log(&mut self, output: &mut Output, message: &str);
    fn keys_checked(
        &mut self,
        output: &mut Output,
        checks: &[RemoteKeyCheck],
        provider: &str,
        source: &str,
    );
    fn values_compared(&mut self, output: &mut Output, checks: &[ValueCheck], source: &str);
    fn failed(&mut self, output: &mut Output, failures: &str);
}
