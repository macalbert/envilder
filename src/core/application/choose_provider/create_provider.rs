use super::provider_settings::ProviderSettings;
use crate::domain::envilder_error::EnvilderError;
use crate::domain::ports::secret_provider::{
    ProviderChoice, SecretProvider, SecretProviderFactory,
};
use crate::domain::provider_configuration::{ProviderProblem, select_provider};
use crate::domain::supported_providers::SUPPORTED_PROVIDERS;

pub fn create_provider(
    providers: &dyn SecretProviderFactory,
    settings: &ProviderSettings,
    warn: &mut dyn FnMut(&str),
) -> Result<Box<dyn SecretProvider>, EnvilderError> {
    let supported = SUPPORTED_PROVIDERS.map(str::to_owned);
    let selection = select_provider(
        settings.requested_provider()?.as_deref(),
        settings.vault_url_presence().as_deref(),
        &supported,
    );
    if settings.has_profile() && selection.provider != "aws" {
        warn(&format!(
            "--profile is only supported with the aws provider and will be ignored \
             (current provider: {}).",
            selection.provider
        ));
    }
    match selection.problem {
        Some(ProviderProblem::Unsupported(message)) => Err(EnvilderError::InvalidArgument(message)),
        Some(ProviderProblem::MissingField(message)) => {
            Err(EnvilderError::DependencyMissing(message))
        }
        None if selection.provider == "azure" => create_azure(providers, settings),
        None => create(
            providers,
            ProviderChoice::Aws {
                profile: settings.aws_profile()?.as_deref(),
            },
        ),
    }
}

fn create_azure(
    providers: &dyn SecretProviderFactory,
    settings: &ProviderSettings,
) -> Result<Box<dyn SecretProvider>, EnvilderError> {
    let vault_url = settings.vault_url().unwrap_or_default();
    create(
        providers,
        ProviderChoice::Azure {
            vault_url: &vault_url,
        },
    )
}

fn create(
    providers: &dyn SecretProviderFactory,
    choice: ProviderChoice,
) -> Result<Box<dyn SecretProvider>, EnvilderError> {
    providers
        .create(choice)
        .map_err(EnvilderError::InvalidArgument)
}
