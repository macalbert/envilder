pub mod pull;
pub mod push;
pub mod push_single;

use crate::terminal::output::Output;

pub fn report_configuration(
    output: &mut Output,
    map_file: Option<&str>,
    provider: &str,
    vault_url: Option<&str>,
) {
    let source = map_file.map_or_else(
        || "configuration".to_owned(),
        |path| format!("configuration from {path}"),
    );
    let vault = vault_note(provider, vault_url);
    output.line(&format!("Using {source}: provider={provider}{vault}"));
}

pub fn warn_about_deprecated_ssm_path(output: &mut Output) {
    let warning = output.palette.yellow(
        "\u{26a0}\u{fe0f}  --ssm-path is deprecated and will be removed in a future release. Use --secret-path instead.",
    );
    output.error_line(&warning);
}

/// The origin only: a vault URL may carry credentials.
fn vault_note(provider: &str, vault_url: Option<&str>) -> String {
    vault_url
        .filter(|_| provider == "azure")
        .and_then(|it| url::Url::parse(it).ok())
        .map_or_else(String::new, |it| {
            format!(", vault={}", it.origin().ascii_serialization())
        })
}
