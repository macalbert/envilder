use envilder_core::application::choose_provider::create_provider::create_provider;
use envilder_core::application::choose_provider::provider_settings::ProviderSettings;
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_validator::ProviderOverrides;
use envilder_core::domain::ports::secret_provider::{SecretProvider, SecretProviderFactory};

use crate::parser::options::{OptionSpec, Options, Takes};
use crate::terminal::output::Output;

pub const MAP: OptionSpec = OptionSpec::listed(
    "--map <path>",
    "--map",
    Takes::Name,
    "Path to the JSON file with environment variable mapping (default: envilder.json)",
);
pub const PROFILE: OptionSpec = OptionSpec::listed(
    "--profile <name>",
    "--profile",
    Takes::Name,
    "AWS CLI profile to use (optional)",
);
pub const PROVIDER: OptionSpec = OptionSpec::listed(
    "--provider <name>",
    "--provider",
    Takes::Name,
    "Cloud provider to use: aws or azure (default: aws)",
);
pub const VAULT_URL: OptionSpec = OptionSpec::listed(
    "--vault-url <url>",
    "--vault-url",
    Takes::Name,
    "Azure Key Vault URL (overrides $config.vaultUrl in map file)",
);

pub fn provider_overrides(options: &Options) -> ProviderOverrides {
    let owned = |name| options.value(name).map(str::to_owned);
    ProviderOverrides {
        provider: owned(PROVIDER.long),
        profile: owned(PROFILE.long),
        vault_url: owned(VAULT_URL.long),
    }
}

pub fn create_provider_warning_on_stderr(
    output: &mut Output,
    providers: &dyn SecretProviderFactory,
    settings: &ProviderSettings,
) -> Result<Box<dyn SecretProvider>, EnvilderError> {
    create_provider(providers, settings, &mut |message| {
        output.error_line(message)
    })
}
