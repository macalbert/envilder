use envilder_core::domain::masked::masked_value;
use envilder_core::domain::secret_outcome::SecretOutcome;

use crate::terminal::alignment::{LABEL_WIDTH, pad, rule};
use crate::terminal::style::Palette;

pub fn resolved_lines(palette: Palette, outcomes: &[SecretOutcome]) -> Vec<String> {
    let title = palette.bold(&palette.yellow("\u{1FA99}  RESOLVING SECRETS"));
    let mut lines = vec![format!("\n{title}"), palette.yellow(&rule())];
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
