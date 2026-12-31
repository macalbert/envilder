#![allow(non_snake_case)]

use envilder_core::application::choose_provider::provider_settings::ProviderSettings;
use envilder_core::domain::json_document::JsonValue;
use envilder_core::domain::map_file_validator::ProviderOverrides;

fn config() -> JsonValue {
    JsonValue::parse(r#"{"provider":"azure","vaultUrl":"https://file.vault.azure.net"}"#)
        .expect("the configuration is valid JSON")
}

#[test]
fn Should_PreferTheChoicesOfTheUser_When_TheMapFileAlsoConfiguresTheProvider() {
    // Arrange
    let overrides = ProviderOverrides {
        provider: Some("aws".to_owned()),
        profile: Some("dev".to_owned()),
        vault_url: None,
    };

    // Act
    let actual = ProviderSettings::merge(Some(&config()), &overrides);

    // Assert
    assert_eq!(actual.target_provider(), Ok("aws".to_owned()));
    assert_eq!(actual.profile().as_deref(), Some("dev"));
    assert_eq!(
        actual.vault_url().as_deref(),
        Some("https://file.vault.azure.net")
    );
}

#[test]
fn Should_KeepTheMapFile_When_TheChoicesOfTheUserAreEmpty() {
    // Arrange
    let overrides = ProviderOverrides {
        provider: Some(String::new()),
        profile: Some(String::new()),
        vault_url: Some(String::new()),
    };

    // Act
    let actual = ProviderSettings::merge(Some(&config()), &overrides);

    // Assert
    assert_eq!(actual.target_provider(), Ok("azure".to_owned()));
    assert_eq!(actual.profile(), None);
    assert_eq!(
        actual.vault_url().as_deref(),
        Some("https://file.vault.azure.net")
    );
}
