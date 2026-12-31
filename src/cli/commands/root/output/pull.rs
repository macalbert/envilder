use envilder_core::application::pull_secrets_to_env::pull_secrets_to_env_command_handler::{
    PullEvent, PullSummary,
};
use envilder_core::domain::secret_outcome::SecretOutcome;
use envilder_core::domain::secret_resolution::{UnresolvedReason, describe_unresolved_secret};
use envilder_core::domain::utf16::{text, units};

use crate::commands::shared::resolved_secrets::resolved_lines;
use crate::terminal::alignment::{LABEL_WIDTH, pad};
use crate::terminal::output::Output;

pub fn report(output: &mut Output, event: PullEvent) {
    match event {
        PullEvent::Resolved(outcomes) => secrets_section(output, outcomes),
        PullEvent::Warning(message) | PullEvent::Failure(message) => output.error_line(message),
    }
}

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

pub fn report_written(output: &mut Output, summary: &PullSummary, env_file: &str) {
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
