//! Which `$config` fields each provider accepts, and the messages that report
//! a provider configuration that cannot work.

pub const DEFAULT_PROVIDER: &str = "aws";

/// Provider-specific `$config` fields and the providers that accept each.
pub const PROVIDER_SPECIFIC_FIELDS: [(&str, &[&str]); 5] = [
    ("profile", &["aws"]),
    ("vaultUrl", &["azure", "hashicorp"]),
    ("projectId", &["gcp"]),
    ("namespace", &["hashicorp"]),
    ("path", &["file"]),
];

/// The `$config` field a provider cannot work without.
pub fn required_field(provider: &str) -> Option<&'static str> {
    match provider {
        "azure" | "hashicorp" => Some("vaultUrl"),
        "gcp" => Some("projectId"),
        "file" => Some("path"),
        _ => None,
    }
}

pub fn unsupported_provider_message(provider: &str, supported_providers: &[String]) -> String {
    format!(
        "Unsupported provider: {provider}. Supported providers: {}",
        supported_providers.join(", ")
    )
}

/// Reports a provider-specific field set for a provider that does not use it.
/// `subject` names where the field came from, such as `--profile` or
/// `$config.profile`.
pub fn field_outside_provider_message(
    subject: &str,
    valid_providers: &[&str],
    provider: &str,
) -> String {
    format!(
        "{subject} is only supported with the {} provider (current provider: {provider}).",
        valid_providers.join(" or ")
    )
}

pub fn required_field_message(field: &str, provider: &str) -> String {
    let flag = match field {
        "profile" => " or via --profile flag",
        "vaultUrl" => " or via --vault-url flag",
        _ => "",
    };
    format!(
        "{field} is required when using {} provider. \
         Set it in $config.{field} in your map file{flag}.",
        provider_label(provider)
    )
}

fn provider_label(provider: &str) -> &str {
    match provider {
        "aws" => "AWS",
        "azure" => "Azure",
        "gcp" => "GCP",
        "hashicorp" => "HashiCorp",
        other => other,
    }
}
