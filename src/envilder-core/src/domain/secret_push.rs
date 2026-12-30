use std::collections::HashMap;

use super::secret_mask::{mask_secret_path, mask_secret_value};

/// A variable of the map file and what the env file holds for it.
#[derive(Debug, Clone, PartialEq)]
pub struct PushCandidate {
    pub variable: Vec<u16>,
    pub path: Vec<u16>,
    pub value: Option<Vec<u16>>,
}

/// One secret to write, with the variables that map to it.
#[derive(Debug, Clone, PartialEq)]
pub struct SecretPush {
    pub path: Vec<u16>,
    pub value: Vec<u16>,
    pub variables: Vec<Vec<u16>>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct SecretPushPlan {
    /// Variables absent from the env file, up to the conflict if there is one.
    pub warnings: Vec<Vec<u16>>,
    /// The error message when two variables give one path different values.
    pub secrets: Result<Vec<SecretPush>, Vec<u16>>,
}

pub fn plan_secret_push(candidates: &[PushCandidate]) -> SecretPushPlan {
    let mut warnings = Vec::new();
    let secrets = group_by_path(candidates, &mut warnings);
    SecretPushPlan { warnings, secrets }
}

fn group_by_path(
    candidates: &[PushCandidate],
    warnings: &mut Vec<Vec<u16>>,
) -> Result<Vec<SecretPush>, Vec<u16>> {
    let mut secrets: Vec<SecretPush> = Vec::new();
    let mut positions: HashMap<&[u16], usize> = HashMap::new();
    for candidate in candidates {
        let Some(value) = &candidate.value else {
            warnings.push(missing_variable_warning(&candidate.variable));
            continue;
        };
        let position = *positions.entry(&candidate.path).or_insert(secrets.len());
        if position == secrets.len() {
            secrets.push(SecretPush {
                path: candidate.path.clone(),
                value: value.clone(),
                variables: Vec::new(),
            });
        }
        let secret = &mut secrets[position];
        if secret.value != *value {
            return Err(conflict_message(secret, &candidate.variable, value));
        }
        secret.variables.push(candidate.variable.clone());
    }
    Ok(secrets)
}

fn missing_variable_warning(variable: &[u16]) -> Vec<u16> {
    [
        &utf16("Warning: Environment variable ")[..],
        variable,
        &utf16(" not found in environment file"),
    ]
    .concat()
}

fn conflict_message(secret: &SecretPush, variable: &[u16], value: &[u16]) -> Vec<u16> {
    [
        &utf16("Conflicting values for secret path '")[..],
        &mask_secret_path(&secret.path),
        &utf16("': '"),
        &secret.variables[0],
        &utf16("' has value '"),
        &mask_secret_value(&secret.value),
        &utf16("' but '"),
        variable,
        &utf16("' has value '"),
        &mask_secret_value(value),
        &utf16("'"),
    ]
    .concat()
}

fn utf16(text: &str) -> Vec<u16> {
    text.encode_utf16().collect()
}
