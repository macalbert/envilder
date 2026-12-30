//! Which credentials `AZURE_TOKEN_CREDENTIALS` leaves in the chain.

/// Whether the metadata endpoint is checked before asking it for a token.
#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Probe {
    First,
    Skipped,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Source {
    Environment,
    WorkloadIdentity,
    ManagedIdentity(Probe),
    VisualStudioCode,
    AzureCli,
    AzurePowerShell,
    AzureDeveloperCli,
}

const PRODUCTION: [Source; 3] = [
    Source::Environment,
    Source::WorkloadIdentity,
    Source::ManagedIdentity(Probe::First),
];

const DEVELOPMENT: [Source; 4] = [
    Source::VisualStudioCode,
    Source::AzureCli,
    Source::AzurePowerShell,
    Source::AzureDeveloperCli,
];

pub fn selected_sources(setting: Option<&str>) -> Result<Vec<Source>, String> {
    let Some(setting) = setting.filter(|it| !it.is_empty()) else {
        return Ok([PRODUCTION.as_slice(), DEVELOPMENT.as_slice()].concat());
    };
    let sources = match setting.trim().to_lowercase().as_str() {
        "" => [PRODUCTION.as_slice(), DEVELOPMENT.as_slice()].concat(),
        "dev" => DEVELOPMENT.to_vec(),
        "prod" => PRODUCTION.to_vec(),
        "environmentcredential" => vec![Source::Environment],
        "workloadidentitycredential" => vec![Source::WorkloadIdentity],
        "managedidentitycredential" => vec![Source::ManagedIdentity(Probe::Skipped)],
        "visualstudiocodecredential" => vec![Source::VisualStudioCode],
        "azureclicredential" => vec![Source::AzureCli],
        "azurepowershellcredential" => vec![Source::AzurePowerShell],
        "azuredeveloperclicredential" => vec![Source::AzureDeveloperCli],
        _ => {
            return Err(format!(
                "Invalid value for AZURE_TOKEN_CREDENTIALS = {setting}. Valid values are \
                 'prod' or 'dev' or any of these credentials - EnvironmentCredential, \
                 WorkloadIdentityCredential, ManagedIdentityCredential, \
                 VisualStudioCodeCredential, AzureCliCredential, AzurePowerShellCredential, \
                 AzureDeveloperCliCredential."
            ));
        }
    };
    Ok(sources)
}
