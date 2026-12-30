use envilder_core::domain::env_file_comparison::{EnvFileKeyComparison, EnvValueStatus};
use envilder_core::domain::secret_existence::SecretExistenceStatus;
use envilder_core::domain::validation_report::{CheckedMapFile, RemoteKeyCheck};

use super::file_name;
use super::report::ValidationReport;
use crate::application::validate_env_file::compare_env_file_values::ValueCheck;
use crate::apps::cli::error_presenter::pad;
use crate::apps::cli::output::Output;
use crate::domain::utf16::text;

/// Prints each step as it happens.
pub struct TextReport;

impl ValidationReport for TextReport {
    fn map_file_checked(&mut self, output: &mut Output, checked: &CheckedMapFile) {
        let palette = output.palette;
        if checked.violations.is_empty() {
            output
                .line(&palette.green(&format!("\u{2713} Map file valid: {}", text(&checked.path))));
            return;
        }
        let count = match checked.violations.len() {
            1 => "1 problem".to_owned(),
            several => format!("{several} problems"),
        };
        let summary = format!(
            "\u{2717} Map file invalid: {} ({count})",
            text(&checked.path)
        );
        output.error_line(&palette.red(&summary));
        for violation in &checked.violations {
            let bullet = palette.red("\u{2022}");
            output.error_line(&format!("  {bullet} {}", violation.message));
        }
    }

    fn env_file_checked(
        &mut self,
        output: &mut Output,
        path: &str,
        comparison: &EnvFileKeyComparison,
    ) {
        let palette = output.palette;
        let name = file_name(path);
        output.line(&palette.bold(&format!("Checking env file {path}")));
        let missing = comparison
            .missing
            .iter()
            .map(|key| (key, format!("missing from {name}")));
        let duplicated = comparison.duplicates.iter().map(|duplicate| {
            let text = format!("duplicated in {name} ({} assignments)", duplicate.count);
            (&duplicate.key, text)
        });
        let rows: Vec<(&String, String)> = missing.chain(duplicated).collect();
        let width = widest(
            rows.iter()
                .map(|(key, _)| *key)
                .chain(&comparison.undeclared),
        );
        for (key, text) in &rows {
            output.line(&format!(
                "  {} {}  {}",
                palette.red("\u{2717}"),
                palette.bold(&pad(key, width)),
                palette.red(text)
            ));
        }
        for key in &comparison.undeclared {
            output.line(&format!(
                "  {} {}  {}",
                palette.yellow("\u{26a0}"),
                palette.bold(&pad(key, width)),
                palette.yellow("not declared in map file")
            ));
        }
        if !rows.is_empty() {
            return;
        }
        let summary = match comparison.present.len() + comparison.missing.len() {
            1 => format!("\u{2713} The 1 declared variable is in {name}"),
            count => format!("\u{2713} All {count} declared variables are in {name}"),
        };
        output.line(&palette.green(&summary));
    }

    fn remote_skipped(&mut self, output: &mut Output) {
        let notice = output.palette.dim(
            "  Remote validation skipped (--offline): no provider was called, so the secrets were not checked.",
        );
        output.line(&notice);
    }

    fn log(&mut self, output: &mut Output, message: &str) {
        output.line(message);
    }

    fn keys_checked(
        &mut self,
        output: &mut Output,
        checks: &[RemoteKeyCheck],
        _provider: &str,
        source: &str,
    ) {
        let palette = output.palette;
        let count = match checks.len() {
            1 => "1 secret".to_owned(),
            several => format!("{several} secrets"),
        };
        let title = palette.bold(&format!("Checking {count} in {source}"));
        output.line(&format!("\n{title}"));
        let variables: Vec<String> = checks.iter().map(|it| text(&it.variable)).collect();
        let paths: Vec<String> = checks.iter().map(|it| text(&it.path)).collect();
        let width = widest(variables.iter());
        let path_width = widest(paths.iter());
        for ((check, variable), path) in checks.iter().zip(&variables).zip(&paths) {
            let status = check.status;
            let description = status.description();
            let (mark, description) = match status {
                SecretExistenceStatus::Exists => {
                    (palette.green("\u{2713}"), palette.green(&description))
                }
                _ => (palette.red("\u{2717}"), palette.red(&description)),
            };
            let reason = check
                .reason
                .as_ref()
                .map_or_else(String::new, |it| palette.dim(&format!(" ({})", text(it))));
            output.line(&format!(
                "  {mark} {}  {}  {description}{reason}",
                palette.bold(&pad(variable, width)),
                palette.dim(&pad(path, path_width))
            ));
        }
        if checks
            .iter()
            .any(|it| it.status != SecretExistenceStatus::Exists)
        {
            return;
        }
        let summary = match checks.len() {
            1 => "\u{2713} 1 secret exists".to_owned(),
            several => format!("\u{2713} All {several} secrets exist"),
        };
        let summary = palette.green(&summary);
        output.line(&format!("\n{summary}"));
    }

    fn values_compared(&mut self, output: &mut Output, checks: &[ValueCheck], source: &str) {
        let palette = output.palette;
        let count = match checks.len() {
            1 => "1 value".to_owned(),
            several => format!("{several} values"),
        };
        output.line(&palette.bold(&format!("Comparing {count} with {source}")));
        let width = widest(checks.iter().map(|it| &it.variable));
        for check in checks {
            let (mark, status) = match check.comparison.status {
                EnvValueStatus::Matches => (palette.green("\u{2713}"), palette.green("matches")),
                EnvValueStatus::Differs => (palette.red("\u{2717}"), palette.red("differs")),
                EnvValueStatus::Unreadable => (palette.red("\u{2717}"), palette.red("unreadable")),
            };
            let reason = check
                .comparison
                .reason
                .as_ref()
                .map_or_else(String::new, |it| palette.dim(&format!(" ({})", text(it))));
            output.line(&format!(
                "  {mark} {}  {status}{reason}",
                palette.bold(&pad(&check.variable, width))
            ));
        }
        if checks
            .iter()
            .any(|it| it.comparison.status != EnvValueStatus::Matches)
        {
            return;
        }
        let summary = match checks.len() {
            1 => "\u{2713} The 1 compared value matches".to_owned(),
            several => format!("\u{2713} All {several} values match"),
        };
        output.line(&palette.green(&summary));
    }

    fn failed(&mut self, output: &mut Output, failures: &str) {
        let summary = output
            .palette
            .red(&format!("\u{2717} Validation failed: {failures}"));
        output.error_line(&summary);
    }
}

/// The longest text, in the UTF-16 units JavaScript counts.
fn widest<'a>(texts: impl Iterator<Item = &'a String>) -> usize {
    texts
        .map(|text| text.encode_utf16().count())
        .max()
        .unwrap_or(0)
}
