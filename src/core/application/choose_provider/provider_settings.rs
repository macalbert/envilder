use crate::domain::envilder_error::EnvilderError;
use crate::domain::json_document::{JsonObject, JsonValue};
use crate::domain::map_file_target::{MapFileTarget, resolve_map_file_target};
use crate::domain::map_file_validator::ProviderOverrides;

pub struct ProviderSettings(JsonValue);

impl ProviderSettings {
    /// The user's own choices win over the map file. An empty one counts as not given.
    pub fn merge(file: Option<&JsonValue>, overrides: &ProviderOverrides) -> Self {
        let mut merged = JsonObject::default();
        if let Some(JsonValue::Object(entries)) = file {
            for (key, value) in entries.entries() {
                merged.insert(key.to_vec(), value.clone());
            }
        }
        let overrides = [
            ("provider", &overrides.provider),
            ("vaultUrl", &overrides.vault_url),
            ("profile", &overrides.profile),
        ];
        for (field, value) in overrides {
            if let Some(value) = value.as_deref().filter(|it| !it.is_empty()) {
                merged.insert(field.encode_utf16().collect(), value.into());
            }
        }
        Self(JsonValue::Object(merged))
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

    pub(super) fn has_profile(&self) -> bool {
        self.0.get("profile").is_some_and(JsonValue::is_truthy)
    }

    /// An unreadable profile must not fall back to the default credentials.
    pub(super) fn aws_profile(&self) -> Result<Option<String>, EnvilderError> {
        let profile = self.profile();
        let unreadable = self.0.get("profile").filter(|it| it.is_truthy());
        match unreadable {
            Some(value) if profile.is_none() => Err(EnvilderError::InvalidArgument(format!(
                "$config.profile must be a string, not {}.",
                value.describe_type()
            ))),
            _ => Ok(profile),
        }
    }

    pub fn target(&self) -> Result<MapFileTarget, EnvilderError> {
        resolve_map_file_target(&self.0).map_err(EnvilderError::InvalidArgument)
    }

    pub fn target_provider(&self) -> Result<String, EnvilderError> {
        self.target().map(|target| target.provider)
    }

    pub(super) fn requested_provider(&self) -> Result<Option<String>, EnvilderError> {
        if !matches!(self.0.get("provider"), None | Some(JsonValue::Text(_))) {
            self.target_provider()?;
        }
        Ok(self.text("provider"))
    }

    /// A map file can hold any JSON type here, and aws ignores the field.
    pub(super) fn vault_url_presence(&self) -> Option<String> {
        let value = self.0.get("vaultUrl").filter(|it| it.is_truthy())?;
        Some(
            self.vault_url()
                .unwrap_or_else(|| value.describe_type().to_owned()),
        )
    }
}
