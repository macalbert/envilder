use super::output::Output;
use crate::domain::ports::secret_provider::SecretProvider;

/// Where the secrets are read from or written to, printed before they are.
pub fn identity_banner(
    output: &Output,
    provider: &dyn SecretProvider,
    profile: Option<&str>,
) -> Option<String> {
    let identity = provider.identity()?;
    let palette = output.palette;
    let separator = palette.dim(" \u{b7} ");
    let account = identity
        .account
        .map_or_else(|| palette.red("unknown"), |it| palette.green(&it));
    let region = identity
        .region
        .map_or_else(|| palette.red("unknown"), |it| palette.yellow(&it));
    Some(format!(
        "\n{}{separator}{}{account}{separator}{}{region}{separator}{}{}",
        palette.bold(&palette.cyan("\u{2601} AWS identity")),
        palette.dim("account="),
        palette.dim("region="),
        palette.dim("profile="),
        palette.magenta(profile.unwrap_or("default")),
    ))
}
