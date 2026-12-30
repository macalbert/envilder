#![allow(non_snake_case)]

use envilder_core::domain::json_document::JsonValue;
use envilder_core::domain::map_file_target::{MapFileTarget, resolve_map_file_target};

const VAULT_URL: &str = "https://my-vault.vault.azure.net";

fn resolve(config: &str) -> Result<MapFileTarget, String> {
    resolve_map_file_target(&JsonValue::parse(config).expect("a JSON document"))
}

fn target(provider: &str, vault_url: Option<&str>) -> MapFileTarget {
    MapFileTarget {
        provider: provider.to_owned(),
        vault_url: vault_url.map(str::to_owned),
    }
}

#[test]
fn Should_DefaultToAws_When_ConfigHasNoProvider() {
    // Arrange
    let configs = ["{}", r#"{"provider":""}"#, r#"{"provider":null}"#, "[]"];

    // Act
    let actual = configs.map(resolve);

    // Assert
    assert_eq!(actual, configs.map(|_| Ok(target("aws", None))));
}

#[test]
fn Should_LowercaseProviderAndKeepVaultUrl_When_ProviderIsAzure() {
    // Arrange
    let config = format!(r#"{{"provider":"AZURE","vaultUrl":"{VAULT_URL}"}}"#);

    // Act
    let actual = resolve(&config);

    // Assert
    assert_eq!(actual, Ok(target("azure", Some(VAULT_URL))));
}

#[test]
fn Should_IgnoreVaultUrlAndProfile_When_ProviderIsAws() {
    // Arrange
    let config = r#"{"provider":"aws","vaultUrl":7,"profile":"dev"}"#;

    // Act
    let actual = resolve(config);

    // Assert
    assert_eq!(actual, Ok(target("aws", None)));
}

#[test]
fn Should_ExplainTheType_When_ProviderOrVaultUrlIsNotText() {
    // Arrange
    let configs = [
        r#"{"provider":0}"#,
        r#"{"provider":"azure","vaultUrl":[1]}"#,
    ];

    // Act
    let actual = configs.map(resolve);

    // Assert
    assert_eq!(
        actual,
        [
            Err("$config.provider must be a string, not a number.".to_owned()),
            Err("$config.vaultUrl must be a string, not an array.".to_owned()),
        ]
    );
}

#[test]
fn Should_MatchTargets_When_VaultUrlDiffersOnlyByCaseSpacesAndTrailingSlash() {
    // Arrange
    let written = target("azure", Some(" HTTPS://My-Vault.vault.azure.net//\u{feff}"));

    // Act
    let actual = written.is_same_as(&target("azure", Some(VAULT_URL)));

    // Assert
    assert!(actual);
}

#[test]
fn Should_NotMatchTargets_When_ProviderOrVaultDiffers() {
    // Arrange
    let written = target("azure", Some(VAULT_URL));
    let others = [
        target("aws", Some(VAULT_URL)),
        target("azure", Some("https://other.vault.azure.net")),
        target("azure", None),
    ];

    // Act
    let actual = others.map(|other| written.is_same_as(&other));

    // Assert
    assert_eq!(actual, [false, false, false]);
}
