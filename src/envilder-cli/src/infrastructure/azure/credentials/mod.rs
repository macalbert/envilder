//! The credential chain of `DefaultAzureCredential` in `@azure/identity`.

pub mod chain;
pub mod challenge_tenant;
mod client_certificate;
mod developer_tools;
pub mod environment;
mod failure_detail;
mod managed_identity;
pub mod powershell;
pub mod selection;
mod workload_identity;

use std::sync::Arc;

use azure_core::http::HttpClient;

use self::chain::{CredentialChain, Link};
use self::challenge_tenant::ChallengeTenant;
use self::developer_tools::{AzureCliLink, AzureDeveloperCliLink, VisualStudioCodeLink};
use self::environment::EnvironmentLink;
use self::managed_identity::ManagedIdentityLink;
use self::powershell::PowerShellLink;
use self::selection::{Source, selected_sources};
use self::workload_identity::WorkloadIdentityLink;

pub fn default_credential(
    environment: impl Fn(&str) -> Option<String>,
    http: Arc<dyn HttpClient>,
    tenant: ChallengeTenant,
) -> Result<CredentialChain, String> {
    let sources = selected_sources(environment("AZURE_TOKEN_CREDENTIALS").as_deref())?;
    let links = sources
        .into_iter()
        .map(|source| -> Box<dyn Link> {
            match source {
                Source::Environment => Box::new(EnvironmentLink::new(&environment, http.clone())),
                Source::WorkloadIdentity => {
                    Box::new(WorkloadIdentityLink::new(&environment, http.clone()))
                }
                Source::ManagedIdentity(probe) => {
                    Box::new(ManagedIdentityLink::new(&environment, http.clone(), probe))
                }
                Source::VisualStudioCode => Box::new(VisualStudioCodeLink),
                Source::AzureCli => Box::new(AzureCliLink(tenant.clone())),
                Source::AzurePowerShell => Box::new(PowerShellLink(tenant.clone())),
                Source::AzureDeveloperCli => Box::new(AzureDeveloperCliLink(tenant.clone())),
            }
        })
        .collect();
    Ok(CredentialChain::new(links))
}
