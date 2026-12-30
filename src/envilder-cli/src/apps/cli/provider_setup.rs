//! The configuration of a run and the provider it chooses.

use envilder_core::domain::json_document::{JsonObject, JsonValue};
use envilder_core::domain::map_file_target::resolve_map_file_target;
use envilder_core::domain::provider_configuration::{ProviderProblem, select_provider};

use super::command_line::parser::Options;
use super::output::Output;
use crate::domain::cli_error::CliError;
use crate::domain::ports::secret_provider::{
    ProviderChoice, SecretProvider, SecretProviderFactory,
};
use crate::domain::supported_providers::SUPPORTED_PROVIDERS;

const OVERRIDES: [(&str, &str); 3] = [
    ("provider", "--provider"),
    ("vaultUrl", "--vault-url"),
    ("profile", "--profile"),
];

/// Why a command cannot go on.
pub enum Stop {
    Error(CliError),
    /// Already explained to the user.
    Reported,
}

impl From<CliError> for Stop {
    fn from(error: CliError) -> Self {
        Self::Error(error)
    }
}

/// The `$config` of the map file with the options that override it.
pub struct Configuration(JsonValue);

impl Configuration {
    pub fn merge(file: Option<&JsonValue>, options: &Options) -> Self {
        let mut merged = JsonObject::default();
        if let Some(JsonValue::Object(entries)) = file {
            for (key, value) in entries.entries() {
                merged.insert(key.to_vec(), value.clone());
            }
        }
        for (field, option) in OVERRIDES {
            if let Some(value) = options.value(option).filter(|it| !it.is_empty()) {
                merged.insert(field.encode_utf16().collect(), value.into());
            }
        }
        Self(JsonValue::Object(merged))
    }

    pub fn value(&self) -> &JsonValue {
        &self.0
    }

    fn text(&self, field: &str) -> Option<String> {
        let Some(JsonValue::Text(text)) = self.0.get(field) else {
            return None;
        };
        Some(String::from_utf16_lossy(text)).filter(|it| !it.is_empty())
    }

    pub fn profile(&self) -> Option<String> {
        self.text("profile")
    }

    pub fn vault_url(&self) -> Option<String> {
        self.text("vaultUrl")
    }

    fn has_profile(&self) -> bool {
        self.0.get("profile").is_some_and(JsonValue::is_truthy)
    }

    /// An unreadable profile must not fall back to the default credentials.
    fn aws_profile(&self) -> Result<Option<String>, CliError> {
        let profile = self.profile();
        let unreadable = self.0.get("profile").filter(|it| it.is_truthy());
        match unreadable {
            Some(value) if profile.is_none() => Err(CliError::InvalidArgument(format!(
                "$config.profile must be a string, not {}.",
                value.describe_type()
            ))),
            _ => Ok(profile),
        }
    }

    /// The provider name as the map file target resolves it.
    pub fn target_provider(&self) -> Result<String, CliError> {
        resolve_map_file_target(&self.0)
            .map(|target| target.provider)
            .map_err(CliError::InvalidArgument)
    }

    fn requested_provider(&self) -> Result<Option<String>, CliError> {
        if !matches!(self.0.get("provider"), None | Some(JsonValue::Text(_))) {
            self.target_provider()?;
        }
        Ok(self.text("provider"))
    }

    /// A map file can hold any JSON type here, and aws ignores the field.
    fn vault_url_presence(&self) -> Option<String> {
        let value = self.0.get("vaultUrl").filter(|it| it.is_truthy())?;
        Some(
            self.vault_url()
                .unwrap_or_else(|| value.describe_type().to_owned()),
        )
    }
}

pub fn create_provider(
    output: &mut Output,
    providers: &dyn SecretProviderFactory,
    configuration: &Configuration,
) -> Result<Box<dyn SecretProvider>, Stop> {
    let mut warn = |message: &str| output.error_line(message);
    create_provider_warning_with(&mut warn, providers, configuration)
}

pub fn create_provider_warning_with(
    warn: &mut dyn FnMut(&str),
    providers: &dyn SecretProviderFactory,
    configuration: &Configuration,
) -> Result<Box<dyn SecretProvider>, Stop> {
    let supported = SUPPORTED_PROVIDERS.map(str::to_owned);
    let selection = select_provider(
        configuration.requested_provider()?.as_deref(),
        configuration.vault_url_presence().as_deref(),
        &supported,
    );
    if configuration.has_profile() && selection.provider != "aws" {
        warn(&format!(
            "--profile is only supported with the aws provider and will be ignored \
             (current provider: {}).",
            selection.provider
        ));
    }
    match selection.problem {
        Some(ProviderProblem::Unsupported(message)) => {
            Err(CliError::InvalidArgument(message).into())
        }
        Some(ProviderProblem::MissingField(message)) => {
            Err(CliError::DependencyMissing(message).into())
        }
        None if selection.provider == "azure" => create_azure(providers, configuration),
        None => create(
            providers,
            ProviderChoice::Aws {
                profile: configuration.aws_profile()?.as_deref(),
            },
        ),
    }
}

fn create_azure(
    providers: &dyn SecretProviderFactory,
    configuration: &Configuration,
) -> Result<Box<dyn SecretProvider>, Stop> {
    let vault_url = configuration.vault_url().unwrap_or_default();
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
) -> Result<Box<dyn SecretProvider>, Stop> {
    providers
        .create(choice)
        .map_err(|message| CliError::InvalidArgument(message).into())
}
