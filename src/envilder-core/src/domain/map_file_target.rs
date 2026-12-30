use super::environment_variable_name::is_ecmascript_whitespace;
use super::json_document::JsonValue;
use super::provider_configuration::DEFAULT_PROVIDER;

/// Where a secret is pushed to. A profile is deliberately absent: it is a
/// local credential choice and never belongs in a committed map file.
#[derive(Debug, Clone, PartialEq)]
pub struct MapFileTarget {
    pub provider: String,
    pub vault_url: Option<String>,
}

impl MapFileTarget {
    pub fn is_same_as(&self, other: &MapFileTarget) -> bool {
        self.provider == other.provider && self.normalized_vault() == other.normalized_vault()
    }

    fn normalized_vault(&self) -> Option<String> {
        let vault_url = self.vault_url.as_deref()?;
        Some(
            vault_url
                .trim_matches(is_ecmascript_whitespace)
                .trim_end_matches('/')
                .to_lowercase(),
        )
    }
}

/// The error is the message for a `$config` field that is not text.
pub fn resolve_map_file_target(config: &JsonValue) -> Result<MapFileTarget, String> {
    let provider = match config.get("provider") {
        None | Some(JsonValue::Null) => String::new(),
        Some(value) => text_of("provider", value)?.to_lowercase(),
    };
    if provider.is_empty() {
        return Ok(MapFileTarget {
            provider: DEFAULT_PROVIDER.to_owned(),
            vault_url: None,
        });
    }
    let vault_url = config
        .get("vaultUrl")
        .filter(|value| provider == "azure" && value.is_truthy())
        .map(|value| text_of("vaultUrl", value))
        .transpose()?;
    Ok(MapFileTarget {
        provider,
        vault_url,
    })
}

fn text_of(field: &str, value: &JsonValue) -> Result<String, String> {
    let JsonValue::Text(text) = value else {
        return Err(format!(
            "$config.{field} must be a string, not {}.",
            value.describe_type()
        ));
    };
    Ok(String::from_utf16_lossy(text))
}
