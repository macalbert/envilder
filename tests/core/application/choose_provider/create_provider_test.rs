#![allow(non_snake_case)]

use std::cell::RefCell;

use envilder_core::application::choose_provider::create_provider::create_provider;
use envilder_core::application::choose_provider::provider_settings::ProviderSettings;
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::map_file_validator::ProviderOverrides;
use envilder_core::domain::ports::secret_provider::{
    ProviderChoice, SecretProvider, SecretProviderFactory,
};

#[derive(Default)]
struct RefusingProviders {
    asked: RefCell<Vec<String>>,
}

impl SecretProviderFactory for RefusingProviders {
    fn create(&self, choice: ProviderChoice) -> Result<Box<dyn SecretProvider>, String> {
        self.asked.borrow_mut().push(format!("{choice:?}"));
        Err("refused".to_owned())
    }
}

fn settings(provider: &str, vault_url: Option<&str>) -> ProviderSettings {
    ProviderSettings::merge(
        None,
        &ProviderOverrides {
            provider: Some(provider.to_owned()),
            profile: Some("dev".to_owned()),
            vault_url: vault_url.map(str::to_owned),
        },
    )
}

#[test]
fn Should_AskForTheProfile_When_TheProviderIsAws() {
    // Arrange
    let providers = RefusingProviders::default();
    let mut warnings = Vec::new();

    // Act
    let actual = create_provider(&providers, &settings("aws", None), &mut |it| {
        warnings.push(it.to_owned())
    });

    // Assert
    assert_eq!(
        actual.err(),
        Some(EnvilderError::InvalidArgument("refused".to_owned()))
    );
    assert_eq!(
        *providers.asked.borrow(),
        [r#"Aws { profile: Some("dev") }"#]
    );
    assert!(warnings.is_empty());
}

#[test]
fn Should_WarnAboutTheProfile_When_TheProviderIsAzure() {
    // Arrange
    let providers = RefusingProviders::default();
    let sut = settings("azure", Some("https://fake.vault.azure.net"));
    let mut warnings = Vec::new();

    // Act
    let actual = create_provider(&providers, &sut, &mut |it| warnings.push(it.to_owned()));

    // Assert
    assert!(actual.is_err());
    assert_eq!(
        *providers.asked.borrow(),
        [r#"Azure { vault_url: "https://fake.vault.azure.net" }"#]
    );
    assert_eq!(
        warnings,
        [
            "--profile is only supported with the aws provider and will be ignored (current provider: azure)."
        ]
    );
}

#[test]
fn Should_CreateNothing_When_AzureHasNoVaultUrl() {
    // Arrange
    let providers = RefusingProviders::default();

    // Act
    let actual = create_provider(&providers, &settings("azure", None), &mut |_| {});

    // Assert
    assert!(matches!(
        actual.err(),
        Some(EnvilderError::DependencyMissing(_))
    ));
    assert!(providers.asked.borrow().is_empty());
}
