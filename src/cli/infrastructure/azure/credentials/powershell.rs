use std::process::Stdio;
use std::time::Duration;

use async_trait::async_trait;
use azure_core::credentials::AccessToken;
use azure_core::time::{Duration as TokenLifetime, OffsetDateTime, parse_rfc3339};
use serde_json::{Deserializer, Value};
use tokio::process::Command;

use super::chain::{Link, LinkFailure};
use super::challenge_tenant::ChallengeTenant;

const PROCESS_TIMEOUT: Duration = Duration::from_secs(60);

const RESOURCE_VARIABLE: &str = "AZURE_IDENTITY_POWERSHELL_RESOURCE";
const TENANT_VARIABLE: &str = "AZURE_IDENTITY_POWERSHELL_TENANT_ID";

/// The values travel in the environment, never in the script.
const SCRIPT: &str = r#"
$tenantId = $env:AZURE_IDENTITY_POWERSHELL_TENANT_ID
$resource = $env:AZURE_IDENTITY_POWERSHELL_RESOURCE
$m = Import-Module Az.Accounts -MinimumVersion 2.2.0 -PassThru
$useSecureString = $m.Version -ge [version]'2.17.0' -and $m.Version -lt [version]'5.0.0'

$params = @{
  ResourceUrl = $resource
}

if ($tenantId.Length -gt 0) {
  $params["TenantId"] = $tenantId
}

if ($useSecureString) {
  $params["AsSecureString"] = $true
}

$token = Get-AzAccessToken @params

$result = New-Object -TypeName PSObject
$result | Add-Member -MemberType NoteProperty -Name ExpiresOn -Value $token.ExpiresOn

if ($token.Token -is [System.Security.SecureString]) {
  if ($PSVersionTable.PSVersion.Major -lt 7) {
    $ssPtr = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($token.Token)
    try {
      $result | Add-Member -MemberType NoteProperty -Name Token -Value ([System.Runtime.InteropServices.Marshal]::PtrToStringBSTR($ssPtr))
    }
    finally {
      [System.Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ssPtr)
    }
  }
  else {
    $result | Add-Member -MemberType NoteProperty -Name Token -Value ($token.Token | ConvertFrom-SecureString -AsPlainText)
  }
}
else {
  $result | Add-Member -MemberType NoteProperty -Name Token -Value $token.Token
}

Write-Output (ConvertTo-Json $result)
"#;

pub fn explain_powershell_failure(output: &str) -> String {
    if output.contains(
        "The specified module 'Az.Accounts' with version '2.2.0' was not loaded because no \
         valid module file was found in any module directory",
    ) {
        return "The 'Az.Account' module >= 2.2.0 is not installed. Install the Azure Az \
                PowerShell module with: \"Install-Module -Name Az -Scope CurrentUser \
                -Repository PSGallery -Force\"."
            .to_owned();
    }
    if output.contains("Run Connect-AzAccount to login") {
        return "Please run 'Connect-AzAccount' from PowerShell to authenticate before using \
                this credential."
            .to_owned();
    }
    format!(
        "Error: {}. To troubleshoot, visit \
         https://aka.ms/azsdk/js/identity/powershellcredential/troubleshoot.",
        output.trim()
    )
}

#[derive(Debug)]
pub struct PowerShellLink(pub ChallengeTenant);

#[async_trait]
impl Link for PowerShellLink {
    async fn token(&self, scopes: &[&str]) -> Result<AccessToken, LinkFailure> {
        let resource = scopes
            .first()
            .map(|it| it.strip_suffix("/.default").unwrap_or(it))
            .unwrap_or_default();
        let tenant = self.0.get().unwrap_or_default();
        request(resource, &tenant)
            .await
            .map_err(|output| LinkFailure::Unavailable(explain_powershell_failure(&output)))
    }
}

fn shells() -> &'static [&'static str] {
    if cfg!(windows) {
        return &["pwsh.exe", "powershell.exe"];
    }
    &["pwsh"]
}

async fn installed_shell() -> Option<&'static str> {
    for shell in shells() {
        if run(Command::new(shell).arg("/?")).await.is_ok() {
            return Some(shell);
        }
    }
    None
}

async fn request(resource: &str, tenant: &str) -> Result<AccessToken, String> {
    let shell = installed_shell()
        .await
        .ok_or("Unable to execute PowerShell. Ensure that it is installed in your system")?;
    let mut command = Command::new(shell);
    command
        .args(["-NoProfile", "-NonInteractive", "-Command", SCRIPT])
        .env(RESOURCE_VARIABLE, resource)
        .env(TENANT_VARIABLE, tenant);
    let output = run(&mut command).await?;
    read_token(&output.stdout, &output.stderr)
}

struct Answer {
    stdout: String,
    stderr: String,
}

async fn run(command: &mut Command) -> Result<Answer, String> {
    command.stdin(Stdio::null()).kill_on_drop(true);
    let output = tokio::time::timeout(PROCESS_TIMEOUT, command.output())
        .await
        .map_err(|_| "PowerShell did not answer in time".to_owned())?
        .map_err(|error| error.to_string())?;
    let stderr = String::from_utf8_lossy(&output.stderr).into_owned();
    if !output.status.success() {
        return Err(stderr);
    }
    let stdout = String::from_utf8_lossy(&output.stdout).into_owned();
    Ok(Answer { stdout, stderr })
}

/// PowerShell can print warnings before the token, and exit with 0 when there is none.
pub fn read_token(output: &str, errors: &str) -> Result<AccessToken, String> {
    let token = output
        .match_indices('{')
        .find_map(|(start, _)| token_at(&output[start..]));
    if let Some(token) = token {
        return Ok(token);
    }
    if errors.trim().is_empty() {
        return Err("PowerShell returned no access token".to_owned());
    }
    Err(errors.to_owned())
}

fn token_at(output: &str) -> Option<AccessToken> {
    let mut documents = Deserializer::from_str(output).into_iter::<Value>();
    let document = documents.next()?.ok()?;
    let token = document["Token"]
        .as_str()
        .filter(|it| !it.is_empty())?
        .to_owned();
    Some(AccessToken::new(
        token,
        expiry(document["ExpiresOn"].as_str()),
    ))
}

/// Windows PowerShell writes dates in its own format: the token is taken as short lived.
fn expiry(text: Option<&str>) -> OffsetDateTime {
    text.and_then(|it| parse_rfc3339(it).ok())
        .unwrap_or_else(|| OffsetDateTime::now_utc() + TokenLifetime::minutes(5))
}
