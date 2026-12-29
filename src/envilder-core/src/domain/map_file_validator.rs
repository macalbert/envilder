//! Checks a parsed map file against `spec/map-file.v1.json` and against the
//! provider configuration it resolves to.

use serde_json::{Map, Value};
use url::Url;

use super::environment_variable_name::{
    invalid_environment_variable_name_message, is_valid_environment_variable_name, is_whitespace,
    quote_name,
};
use super::provider_configuration::{
    DEFAULT_PROVIDER, PROVIDER_SPECIFIC_FIELDS, field_outside_provider_message, required_field,
    required_field_message, unsupported_provider_message,
};

/// One reason a map file cannot be used. `key` names the offending entry
/// (`DB_URL`, `$config.profile`, `--provider`, or `(root)` for the document
/// itself), and `message` describes it on its own. Neither ever carries a
/// mapped value.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct MapFileViolation {
    pub key: String,
    pub message: String,
}

impl MapFileViolation {
    pub fn new(key: impl Into<String>, message: impl Into<String>) -> Self {
        Self {
            key: key.into(),
            message: message.into(),
        }
    }
}

/// Provider options given as flags. An empty one counts as not given.
#[derive(Debug, Clone, Default)]
pub struct ProviderOverrides {
    pub provider: Option<String>,
    pub profile: Option<String>,
    pub vault_url: Option<String>,
}

/// What the map file is checked against besides the schema: the provider
/// options given outside the file, which take precedence over `$config` as
/// they do on a run, and the providers the caller can actually use.
#[derive(Debug, Clone, Default)]
pub struct MapFileValidationContext {
    pub overrides: ProviderOverrides,
    pub supported_providers: Vec<String>,
}

const CONFIG_FIELDS: [&str; 10] = [
    "provider",
    "profile",
    "vaultUrl",
    "projectId",
    "namespace",
    "path",
    "name",
    "description",
    "owner",
    "environment",
];

/// Returns every violation found, an empty list when the file is usable. The
/// cross-provider rules run on the configuration a run would use, so a flag
/// can both fix and break it.
pub fn validate_map_file(
    document: &Value,
    context: &MapFileValidationContext,
) -> Vec<MapFileViolation> {
    let Value::Object(entries) = document else {
        return vec![MapFileViolation::new(
            "(root)",
            "The map file must be a JSON object.",
        )];
    };

    let mut violations = Vec::new();
    for (key, value) in entries {
        match key.as_str() {
            "$schema" => violations.extend(validate_uri(key, value)),
            "$config" => violations.extend(validate_config(value)),
            _ if key.starts_with('$') => violations.push(MapFileViolation::new(
                key,
                format!(
                    "{} is reserved: only $schema and $config may start with \"$\".",
                    format_key(key)
                ),
            )),
            _ => violations.extend(validate_mapping(key, value)),
        }
    }

    let file_config = entries.get("$config").and_then(Value::as_object);
    violations.extend(validate_provider_configuration(file_config, context));
    violations
}

fn validate_mapping(key: &str, value: &Value) -> Vec<MapFileViolation> {
    let mut violations = Vec::new();
    if !is_valid_environment_variable_name(key) {
        violations.push(MapFileViolation::new(
            key,
            format!("{}.", invalid_environment_variable_name_message(key)),
        ));
    }
    if !value.is_string() {
        // The type only: the value itself may be a secret pasted by mistake.
        violations.push(MapFileViolation::new(
            key,
            format!(
                "{} must map to a string secret path, not {}.",
                format_key(key),
                describe_type(value)
            ),
        ));
    }
    violations
}

fn validate_config(config: &Value) -> Vec<MapFileViolation> {
    let Value::Object(fields) = config else {
        return vec![MapFileViolation::new(
            "$config",
            "$config must be an object.",
        )];
    };
    fields
        .iter()
        .filter_map(|(field, value)| validate_config_field(field, value))
        .collect()
}

fn validate_config_field(field: &str, value: &Value) -> Option<MapFileViolation> {
    let key = format!("$config.{field}");
    if !CONFIG_FIELDS.contains(&field) {
        let message = format!(
            "{} is not a known field. Allowed fields: {}.",
            format_key(&key),
            CONFIG_FIELDS.join(", ")
        );
        return Some(MapFileViolation::new(key, message));
    }
    if field == "vaultUrl" {
        return validate_uri(&key, value);
    }
    validate_string(&key, value)
}

fn validate_string(key: &str, value: &Value) -> Option<MapFileViolation> {
    if value.is_string() {
        return None;
    }
    Some(MapFileViolation::new(
        key,
        format!("{key} must be a string, not {}.", describe_type(value)),
    ))
}

fn validate_uri(key: &str, value: &Value) -> Option<MapFileViolation> {
    match value.as_str() {
        None => validate_string(key, value),
        Some(text) if is_uri(text) => None,
        Some(_) => Some(MapFileViolation::new(
            key,
            format!("{key} must be an absolute URI."),
        )),
    }
}

/// A configuration field with the key that named it, for the report.
struct Setting {
    field: &'static str,
    value: String,
    source: String,
}

/// Resolves the configuration a run would use (flags over `$config`, `aws`
/// when no provider is named) and applies the cross-provider rules to it.
/// Fields with the wrong type are left to the schema checks above.
fn validate_provider_configuration(
    file_config: Option<&Map<String, Value>>,
    context: &MapFileValidationContext,
) -> Vec<MapFileViolation> {
    let supported_providers = &context.supported_providers;
    let is_supported = |name: &str| supported_providers.iter().any(|it| it == name);
    let effective = resolve_effective_config(file_config, &context.overrides);
    let find = |field: &str| effective.iter().find(|setting| setting.field == field);

    let (provider, provider_source) = match find("provider") {
        Some(setting) => (setting.value.as_str(), setting.source.as_str()),
        None => (DEFAULT_PROVIDER, "$config.provider"),
    };
    if !is_supported(provider) {
        let message = unsupported_provider_message(&format_key(provider), supported_providers);
        return vec![MapFileViolation::new(
            provider_source,
            format!("{message}."),
        )];
    }

    let mut violations = Vec::new();
    for (field, valid_providers) in PROVIDER_SPECIFIC_FIELDS {
        let Some(setting) = find(field) else {
            continue;
        };
        if valid_providers.contains(&provider) {
            continue;
        }
        let usable: Vec<&str> = valid_providers
            .iter()
            .copied()
            .filter(|name| is_supported(name))
            .collect();
        let suggested = if usable.is_empty() {
            valid_providers
        } else {
            &usable
        };
        violations.push(MapFileViolation::new(
            &setting.source,
            field_outside_provider_message(&setting.source, suggested, provider),
        ));
    }

    if let Some(field) = required_field(provider)
        && find(field).is_none()
    {
        violations.push(MapFileViolation::new(
            format!("$config.{field}"),
            required_field_message(field, provider),
        ));
    }
    violations
}

fn resolve_effective_config(
    file_config: Option<&Map<String, Value>>,
    overrides: &ProviderOverrides,
) -> Vec<Setting> {
    CONFIG_FIELDS
        .into_iter()
        .filter_map(|field| {
            if let Some((flag, value)) = given_flag(field, overrides) {
                return Some(Setting {
                    field,
                    value,
                    source: flag.to_owned(),
                });
            }
            let value = file_config?.get(field)?.as_str()?;
            Some(Setting {
                field,
                value: value.to_owned(),
                source: format!("$config.{field}"),
            })
        })
        .collect()
}

/// Empty flags are ignored, as they are on a run.
fn given_flag(field: &str, overrides: &ProviderOverrides) -> Option<(&'static str, String)> {
    let (flag, value) = match field {
        "provider" => (
            "--provider",
            overrides.provider.as_ref().map(|it| it.to_lowercase()),
        ),
        "profile" => ("--profile", overrides.profile.clone()),
        "vaultUrl" => ("--vault-url", overrides.vault_url.clone()),
        _ => return None,
    };
    value
        .filter(|text| !text.is_empty())
        .map(|text| (flag, text))
}

fn is_uri(value: &str) -> bool {
    let Some((scheme, rest)) = value.split_once(':') else {
        return false;
    };
    scheme.starts_with(|first: char| first.is_ascii_alphabetic())
        && scheme
            .chars()
            .all(|it| it.is_ascii_alphanumeric() || matches!(it, '+' | '.' | '-'))
        && !rest.chars().any(is_whitespace)
        && Url::parse(value).is_ok()
}

fn describe_type(value: &Value) -> &'static str {
    match value {
        Value::Null => "null",
        Value::Bool(_) => "a boolean",
        Value::Number(_) => "a number",
        Value::String(_) => "a string",
        Value::Array(_) => "an array",
        Value::Object(_) => "an object",
    }
}

/// Keys are untrusted input: anything outside a plain identifier is quoted, so
/// a key carrying a line break cannot split the report.
fn format_key(key: &str) -> String {
    let is_plain = !key.is_empty()
        && key
            .chars()
            .all(|it| it.is_ascii_alphanumeric() || matches!(it, '_' | '$' | '.' | '/' | '-'));
    if is_plain {
        key.to_owned()
    } else {
        quote_name(key)
    }
}
