use super::output::Output;
use super::style::Palette;
use crate::domain::cli_error::CliError;
use crate::domain::secret_outcome::FetchFailure;

pub const FAILURE: u8 = 1;

const RULE_WIDTH: usize = 60;
const LABEL_WIDTH: usize = 20;

pub fn present_error(output: &mut Output, error: &CliError) -> u8 {
    output.error_line(&render_error(output.palette, error));
    FAILURE
}

pub fn render_error(palette: Palette, error: &CliError) -> String {
    let lines = match error {
        CliError::SsoSessionExpired { profile, .. } => {
            sso_session_expired(palette, profile.as_deref())
        }
        CliError::ExpiredCredentials => expired_credentials(palette),
        CliError::SecretsFetch(failures) => secrets_fetch(palette, failures),
        _ => fallback(palette, error.message()),
    };
    lines.join("\n")
}

/// The command that signs in again.
pub fn sso_login_command(profile: Option<&str>) -> String {
    match profile {
        Some(profile) => format!("aws sso login --profile {profile}"),
        None => "aws sso login".to_owned(),
    }
}

fn sso_session_expired(palette: Palette, profile: Option<&str>) -> Vec<String> {
    let body = match profile {
        Some(profile) => format!(
            "  {}{}{}",
            palette.dim("Your AWS SSO session for profile "),
            palette.magenta(&format!("\"{profile}\"")),
            palette.dim(" ran out of lives.")
        ),
        None => format!(
            "  {}",
            palette.dim("Your AWS SSO session ran out of lives.")
        ),
    };
    vec![
        game_over(palette, "SSO session expired"),
        String::new(),
        body,
        String::new(),
        format!("  {}", palette.bold(&palette.yellow("\u{2b95} CONTINUE?"))),
        format!(
            "  {}{}",
            palette.dim("   Run:  "),
            palette.cyan(&sso_login_command(profile))
        ),
        format!("  {}", palette.dim("   then re-run your envilder command.")),
        String::new(),
    ]
}

fn game_over(palette: Palette, title: &str) -> String {
    let title = format!("\u{1F4A5} GAME OVER \u{2014} {title}");
    format!("\n{}", palette.bold(&palette.red(&title)))
}

fn fallback(palette: Palette, message: &str) -> Vec<String> {
    vec![
        game_over(palette, "you fell down the wrong pipe!"),
        String::new(),
        format!("  {}", palette.dim(message)),
        String::new(),
    ]
}

fn expired_credentials(palette: Palette) -> Vec<String> {
    vec![
        game_over(palette, "AWS credentials expired"),
        String::new(),
        format!("  {}", palette.dim("Your security token ran out of time.")),
        String::new(),
        format!("  {}", palette.bold(&palette.yellow("\u{2b95} CONTINUE?"))),
        format!(
            "  {}{}{}{}",
            palette.dim("   Refresh your credentials and retry "),
            palette.dim("(for SSO: "),
            palette.cyan("aws sso login"),
            palette.dim(").")
        ),
        String::new(),
    ]
}

fn secrets_fetch(palette: Palette, failures: &[FetchFailure]) -> Vec<String> {
    let mut lines = vec![
        game_over(palette, "some secrets could not be fetched"),
        palette.red(&"\u{2501}".repeat(RULE_WIDTH)),
    ];
    for failure in failures {
        lines.push(format!(
            "  {}{}{}{}",
            palette.red("\u{2717} "),
            palette.bold(&pad(&failure.variable, LABEL_WIDTH)),
            palette.dim("\u{2192} "),
            palette.dim(&failure.masked_path)
        ));
    }
    lines.push(String::new());
    lines.push(format!(
        "  {}",
        palette.bold(&palette.yellow("\u{2b95} WHY?"))
    ));
    let mut reasons: Vec<&str> = Vec::new();
    for failure in failures {
        if !reasons.contains(&failure.reason.as_str()) {
            reasons.push(&failure.reason);
        }
    }
    for reason in reasons {
        lines.push(format!("     {}", explain(palette, reason)));
    }
    lines.push(String::new());
    lines
}

fn explain(palette: Palette, reason: &str) -> String {
    if is_denial(reason) {
        return palette.bold(&palette.red(reason));
    }
    palette.dim(reason)
}

fn is_denial(reason: &str) -> bool {
    let reason = reason.to_ascii_lowercase();
    let denied = reason.match_indices("access").any(|(start, word)| {
        let mut rest = reason[start + word.len()..].chars();
        let next = rest.clone().next();
        if next != Some('d') {
            rest.next();
        }
        rest.as_str().starts_with("denied")
    });
    denied || reason.contains("not authorized") || reason.contains("forbidden")
}

/// Pads as JavaScript `padEnd` does, counting UTF-16 units.
pub fn pad(text: &str, width: usize) -> String {
    let length = text.encode_utf16().count();
    format!("{text}{}", " ".repeat(width.saturating_sub(length)))
}
