pub const DEFAULT_PROVIDER: &str = "aws";

pub const PROVIDER_SPECIFIC_FIELDS: [(&str, &[&str]); 5] = [
    ("profile", &["aws"]),
    ("vaultUrl", &["azure", "hashicorp"]),
    ("projectId", &["gcp"]),
    ("namespace", &["hashicorp"]),
    ("path", &["file"]),
];

#[derive(Debug, PartialEq)]
pub enum ProviderProblem {
    Unsupported(String),
    MissingField(String),
}

#[derive(Debug, PartialEq)]
pub struct ProviderSelection {
    pub provider: String,
    pub problem: Option<ProviderProblem>,
}

pub fn select_provider(
    requested: Option<&str>,
    vault_url: Option<&str>,
    supported_providers: &[String],
) -> ProviderSelection {
    let requested = requested
        .filter(|name| !name.is_empty())
        .unwrap_or(DEFAULT_PROVIDER);
    let provider = requested.to_lowercase();
    if !is_supported(&provider, supported_providers) {
        let message = unsupported_provider_message(requested, supported_providers);
        return ProviderSelection {
            provider,
            problem: Some(ProviderProblem::Unsupported(message)),
        };
    }
    let problem = required_field(&provider)
        .filter(|field| *field != "vaultUrl" || vault_url.is_none_or(str::is_empty))
        .map(|field| ProviderProblem::MissingField(required_field_message(field, &provider)));
    ProviderSelection { provider, problem }
}

pub fn is_supported(provider: &str, supported_providers: &[String]) -> bool {
    supported_providers.iter().any(|it| it == provider)
}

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
