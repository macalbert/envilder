use std::collections::HashMap;

use envilder_core::domain::environment_variable_name::is_ecmascript_whitespace;

#[derive(Default)]
pub struct SecretNames(HashMap<String, String>);

impl SecretNames {
    /// Key Vault names ignore case, so two references can reach the same secret.
    pub fn resolve(&mut self, original: &str) -> Result<String, String> {
        if original.trim_matches(is_ecmascript_whitespace).is_empty() {
            return Err("Invalid secret name: name cannot be empty or whitespace-only.".to_owned());
        }
        let normalized = original.trim_start_matches('/').replace('/', "-");
        let existing = self
            .0
            .entry(normalized.to_lowercase())
            .or_insert_with(|| original.to_owned());
        if existing != original {
            return Err(format!(
                "Secret name collision: '{original}' and '{existing}' both resolve to \
                 '{normalized}'. Use distinct Key Vault secret names in your map file when \
                 targeting Azure."
            ));
        }
        Ok(normalized)
    }
}
