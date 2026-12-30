use envilder_core::domain::secret_resolution::{UnresolvedReason, describe_unresolved_secret};

use super::error_presenter::pad;
use super::output::Output;
use super::provider_setup::Stop;
use super::style::Palette;
use crate::application::pull_secrets_to_env::pull_secrets_to_env_command_handler::{
    PullEvent, pull_secrets_to_env,
};
use crate::domain::masked::masked_value;
use crate::domain::ports::file_store::FileStore;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_outcome::SecretOutcome;
use crate::domain::utf16::{text, units};

const RULE_WIDTH: usize = 60;
const LABEL_WIDTH: usize = 20;

pub fn run(
    output: &mut Output,
    files: &dyn FileStore,
    provider: &dyn SecretProvider,
    map_file: &str,
    env_file: &str,
) -> Result<(), Stop> {
    let summary = pull_secrets_to_env(files, provider, map_file, env_file, &mut |event| {
        report(output, event)
    })?;
    let palette = output.palette;
    let loaded = format!(
        "  \u{2014}  {}/{} secrets loaded \u{b7} ",
        summary.resolved, summary.total
    );
    output.line(&format!(
        "\n{}{}{}{}\n",
        palette.bold(&palette.green("\u{2b50} LEVEL CLEARED")),
        palette.dim(&loaded),
        palette.bold(env_file),
        palette.dim(" written")
    ));
    Ok(())
}

fn report(output: &mut Output, event: PullEvent) {
    match event {
        PullEvent::Resolved(outcomes) => secrets_section(output, outcomes),
        PullEvent::Warning(message) | PullEvent::Failure(message) => output.error_line(message),
    }
}

/// The resolved secrets with their values masked, then the skipped ones.
fn secrets_section(output: &mut Output, outcomes: &[SecretOutcome]) {
    if outcomes
        .iter()
        .all(|it| matches!(it, SecretOutcome::Failed(_)))
    {
        return;
    }
    for line in resolved_lines(output.palette, outcomes) {
        output.line(&line);
    }
    for outcome in outcomes {
        skipped_warning(output, outcome);
    }
}

/// The title and one line per resolved secret, its value masked.
pub fn resolved_lines(palette: Palette, outcomes: &[SecretOutcome]) -> Vec<String> {
    let title = palette.bold(&palette.yellow("\u{1FA99}  RESOLVING SECRETS"));
    let mut lines = vec![
        format!("\n{title}"),
        palette.yellow(&"\u{2501}".repeat(RULE_WIDTH)),
    ];
    for outcome in outcomes {
        let SecretOutcome::Resolved { variable, value } = outcome else {
            continue;
        };
        lines.push(format!(
            "  {}{}{}{}",
            palette.green("\u{2713} "),
            palette.bold(&pad(variable, LABEL_WIDTH)),
            palette.dim("\u{2192} "),
            palette.dim(&masked_value(value))
        ));
    }
    lines
}

fn skipped_warning(output: &mut Output, outcome: &SecretOutcome) {
    let SecretOutcome::Unresolved {
        variable,
        path,
        reason,
    } = outcome
    else {
        return;
    };
    let palette = output.palette;
    let note = text(&describe_unresolved_secret(&units(path), *reason).skipped_note);
    let name = pad(variable, LABEL_WIDTH);
    let line = match reason {
        UnresolvedReason::NotFound => format!(
            "  {}{} {}",
            palette.red("\u{2717} "),
            palette.bold(&palette.red(&name)),
            palette.red(&note)
        ),
        UnresolvedReason::Empty => format!(
            "  {}{} {}",
            palette.yellow("\u{26a0} "),
            palette.bold(&name),
            palette.dim(&note)
        ),
    };
    output.error_line(&line);
}
