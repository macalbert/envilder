#![allow(non_snake_case)]

use envilder_core::domain::map_file_validator::{
    MapFileValidationContext, MapFileViolation, ProviderOverrides, validate_map_file,
};
use serde_json::json;

const VAULT_URL: &str = "https://my-vault.vault.azure.net";
const SECRET_LOOKING_VALUE: &str = "fake-secret-value-9Zq4Rt7Wm2Lp";

fn context_with(overrides: ProviderOverrides) -> MapFileValidationContext {
    MapFileValidationContext {
        overrides,
        supported_providers: vec!["aws".to_owned(), "azure".to_owned()],
    }
}

fn cli_context() -> MapFileValidationContext {
    context_with(ProviderOverrides::default())
}

fn keys_of(violations: &[MapFileViolation]) -> Vec<&str> {
    violations.iter().map(|it| it.key.as_str()).collect()
}

fn messages_of(violations: &[MapFileViolation]) -> Vec<&str> {
    violations.iter().map(|it| it.message.as_str()).collect()
}

#[test]
fn Should_ReturnNoViolation_When_MapFileMatchesSchema() {
    // Arrange
    let document = json!({
        "$schema": "https://envilder.com/schema/map-file.v1.json",
        "$config": { "provider": "azure", "vaultUrl": VAULT_URL, "owner": "platform" },
        "DB_URL": "/app/db",
    });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(actual, []);
}

#[test]
fn Should_ReportRoot_When_DocumentIsNotAnObject() {
    // Arrange
    let document = json!(["DB_URL"]);

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        actual,
        [MapFileViolation::new(
            "(root)",
            "The map file must be a JSON object."
        )]
    );
}

#[test]
fn Should_ReportViolationsInDocumentOrder_When_MapFileBreaksSeveralRules() {
    // Arrange
    let document = json!({
        "PORT": 5432,
        "$extra": "x",
        "$config": { "provider": "aws", "region": "eu-west-1" },
        "DB URL": "/app/db",
    });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        keys_of(&actual),
        ["PORT", "$extra", "$config.region", "DB URL"]
    );
}

#[test]
fn Should_NameTheTypeFound_When_MappingIsNotAString() {
    // Arrange
    let document = json!({ "A": null, "B": true, "C": 1, "D": [], "E": {} });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        messages_of(&actual),
        [
            "A must map to a string secret path, not null.",
            "B must map to a string secret path, not a boolean.",
            "C must map to a string secret path, not a number.",
            "D must map to a string secret path, not an array.",
            "E must map to a string secret path, not an object.",
        ]
    );
}

#[test]
fn Should_ReportReservedKey_When_UnknownKeyStartsWithDollar() {
    // Arrange
    let document = json!({ "$extra": "x" });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        messages_of(&actual),
        ["$extra is reserved: only $schema and $config may start with \"$\"."]
    );
}

#[test]
fn Should_ListAllowedFields_When_ConfigFieldIsUnknown() {
    // Arrange
    let document = json!({ "$config": { "region": "eu-west-1" } });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        messages_of(&actual),
        [
            "$config.region is not a known field. Allowed fields: provider, profile, vaultUrl, projectId, namespace, path, name, description, owner, environment."
        ]
    );
}

#[test]
fn Should_ReportConfigAndFieldTypes_When_TheyAreWrong() {
    // Arrange
    let document = json!({ "$schema": 5, "$config": { "owner": 5 } });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        messages_of(&actual),
        [
            "$schema must be a string, not a number.",
            "$config.owner must be a string, not a number.",
        ]
    );
}

#[test]
fn Should_ReportConfig_When_ConfigIsNotAnObject() {
    // Arrange
    let document = json!({ "$config": "aws" });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(messages_of(&actual), ["$config must be an object."]);
}

#[test]
fn Should_ReportUri_When_ItIsNotAbsolute() {
    // Arrange
    let uris = [
        "my-vault",
        "//my-vault.vault.azure.net",
        "https://",
        "https://my vault",
        "1https://my-vault",
        "https://my-vault:port",
    ];

    // Act
    let actual = uris.map(|uri| validate_map_file(&json!({ "$schema": uri }), &cli_context()));

    // Assert
    let expected = vec![MapFileViolation::new(
        "$schema",
        "$schema must be an absolute URI.",
    )];
    assert_eq!(actual, [(); 6].map(|()| expected.clone()));
}

#[test]
fn Should_ReportUnsupportedProvider_When_CallerCannotUseIt() {
    // Arrange
    let document = json!({ "$config": { "provider": "gcp", "projectId": "p" } });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        actual,
        [MapFileViolation::new(
            "$config.provider",
            "Unsupported provider: gcp. Supported providers: aws, azure."
        )]
    );
}

#[test]
fn Should_ReportField_When_ProviderDoesNotUseIt() {
    // Arrange
    let document = json!({
        "$config": { "provider": "azure", "vaultUrl": VAULT_URL, "profile": "dev" },
    });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert_eq!(
        actual,
        [MapFileViolation::new(
            "$config.profile",
            "$config.profile is only supported with the aws provider (current provider: azure)."
        )]
    );
}

#[test]
fn Should_SuggestEveryValidProvider_When_CallerSupportsNoneOfThem() {
    // Arrange
    let document = json!({ "$config": { "vaultUrl": VAULT_URL } });
    let context = MapFileValidationContext {
        supported_providers: vec!["aws".to_owned()],
        ..Default::default()
    };

    // Act
    let actual = validate_map_file(&document, &context);

    // Assert
    assert_eq!(
        messages_of(&actual),
        [
            "$config.vaultUrl is only supported with the azure or hashicorp provider (current provider: aws)."
        ]
    );
}

#[test]
fn Should_ReportRequiredField_When_ProviderCannotWorkWithoutIt() {
    // Arrange
    let providers = ["azure", "gcp", "file"];
    let context = MapFileValidationContext {
        supported_providers: providers.map(str::to_owned).to_vec(),
        ..Default::default()
    };

    // Act
    let actual = providers
        .map(|name| validate_map_file(&json!({ "$config": { "provider": name } }), &context));

    // Assert
    assert_eq!(
        actual.concat(),
        [
            MapFileViolation::new(
                "$config.vaultUrl",
                "vaultUrl is required when using Azure provider. Set it in $config.vaultUrl in your map file or via --vault-url flag."
            ),
            MapFileViolation::new(
                "$config.projectId",
                "projectId is required when using GCP provider. Set it in $config.projectId in your map file."
            ),
            MapFileViolation::new(
                "$config.path",
                "path is required when using file provider. Set it in $config.path in your map file."
            ),
        ]
    );
}

#[test]
fn Should_ApplyFlagsOverConfig_When_BothAreGiven() {
    // Arrange
    let document = json!({ "$config": { "provider": "aws", "profile": "dev" } });
    let context = context_with(ProviderOverrides {
        provider: Some("Azure".to_owned()),
        vault_url: Some(VAULT_URL.to_owned()),
        ..Default::default()
    });

    // Act
    let actual = validate_map_file(&document, &context);

    // Assert
    assert_eq!(
        messages_of(&actual),
        ["$config.profile is only supported with the aws provider (current provider: azure)."]
    );
}

#[test]
fn Should_ReportFlag_When_FlagBreaksTheConfiguration() {
    // Arrange
    let document = json!({ "DB_URL": "/app/db" });
    let context = context_with(ProviderOverrides {
        vault_url: Some(VAULT_URL.to_owned()),
        ..Default::default()
    });

    // Act
    let actual = validate_map_file(&document, &context);

    // Assert
    assert_eq!(
        actual,
        [MapFileViolation::new(
            "--vault-url",
            "--vault-url is only supported with the azure provider (current provider: aws)."
        )]
    );
}

#[test]
fn Should_IgnoreFlag_When_ItIsEmpty() {
    // Arrange
    let document = json!({ "$config": { "provider": "azure", "vaultUrl": VAULT_URL } });
    let context = context_with(ProviderOverrides {
        provider: Some(String::new()),
        profile: Some(String::new()),
        vault_url: Some(String::new()),
    });

    // Act
    let actual = validate_map_file(&document, &context);

    // Assert
    assert_eq!(actual, []);
}

#[test]
fn Should_NeverIncludeMappedValues_When_ReportingViolations() {
    // Arrange
    let document = json!({
        "$config": { "provider": "azure", "profile": SECRET_LOOKING_VALUE },
        "BAD NAME": SECRET_LOOKING_VALUE,
        "NESTED": { "value": SECRET_LOOKING_VALUE },
        "LIST": [SECRET_LOOKING_VALUE],
    });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert!(!format!("{actual:?}").contains(SECRET_LOOKING_VALUE));
}

#[test]
fn Should_QuoteKey_When_KeyContainsLineBreak() {
    // Arrange
    let document = json!({ "A\nB": 5 });

    // Act
    let actual = validate_map_file(&document, &cli_context());

    // Assert
    assert!(actual.iter().all(|it| !it.message.contains('\n')));
}
