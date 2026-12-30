//! The credentials of the tools a developer is signed in with.

use async_trait::async_trait;
use azure_core::credentials::{AccessToken, TokenCredential};
use azure_identity::{
    AzureCliCredential, AzureCliCredentialOptions, AzureDeveloperCliCredential,
    AzureDeveloperCliCredentialOptions,
};

use super::chain::{Link, LinkFailure};
use super::challenge_tenant::ChallengeTenant;
use super::failure_detail::failure_detail;

const NO_VISUAL_STUDIO_CODE: &str = "Visual Studio Code Authentication is not available. Ensure \
     you have have Azure Resources Extension installed in VS Code, signed into Azure via VS \
     Code, installed the @azure/identity-vscode package, and properly configured the extension.";

struct Messages {
    login_command: &'static str,
    not_found: &'static str,
    not_signed_in: &'static str,
}

const AZURE_CLI: Messages = Messages {
    login_command: "az login",
    not_found: "Azure CLI could not be found. Please visit https://aka.ms/azure-cli for \
                installation instructions and then, once installed, authenticate to your Azure \
                account using 'az login'.",
    not_signed_in: "Please run 'az login' from a command prompt to authenticate before using \
                    this credential.",
};

const AZURE_DEVELOPER_CLI: Messages = Messages {
    login_command: "azd auth login",
    not_found: "Azure Developer CLI couldn't be found. To mitigate this issue, see the \
                troubleshooting guidelines at \
                https://aka.ms/azsdk/js/identity/azdevclicredential/troubleshoot.",
    not_signed_in: "Please run 'azd auth login' from a command prompt to authenticate before \
                    using this credential. For more information, see the troubleshooting \
                    guidelines at \
                    https://aka.ms/azsdk/js/identity/azdevclicredential/troubleshoot.",
};

impl Messages {
    fn explain(&self, error: &azure_core::Error) -> LinkFailure {
        LinkFailure::Unavailable(self.message_of(failure_detail(error)))
    }

    fn message_of(&self, detail: String) -> String {
        if detail.contains("on PATH") {
            return self.not_found.to_owned();
        }
        if detail.contains(self.login_command) {
            return self.not_signed_in.to_owned();
        }
        detail
    }
}

/// Needs a plugin the Node.js CLI does not install either.
#[derive(Debug)]
pub struct VisualStudioCodeLink;

#[async_trait]
impl Link for VisualStudioCodeLink {
    async fn token(&self, _scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        Err(LinkFailure::Unavailable(NO_VISUAL_STUDIO_CODE.to_owned()))
    }
}

#[derive(Debug)]
pub struct AzureCliLink(pub ChallengeTenant);

#[async_trait]
impl Link for AzureCliLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let options = AzureCliCredentialOptions {
            tenant_id: self.0.get(),
            ..AzureCliCredentialOptions::default()
        };
        let explain = |error| AZURE_CLI.explain(&error);
        let credential = AzureCliCredential::new(Some(options)).map_err(explain)?;
        credential.get_token(scopes, None).await.map_err(explain)
    }
}

#[derive(Debug)]
pub struct AzureDeveloperCliLink(pub ChallengeTenant);

#[async_trait]
impl Link for AzureDeveloperCliLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let options = AzureDeveloperCliCredentialOptions {
            tenant_id: self.0.get(),
            ..AzureDeveloperCliCredentialOptions::default()
        };
        let explain = |error| AZURE_DEVELOPER_CLI.explain(&error);
        let credential = AzureDeveloperCliCredential::new(Some(options)).map_err(explain)?;
        credential.get_token(scopes, None).await.map_err(explain)
    }
}
