use std::env;
use std::time::Duration;

use aws_config::default_provider::credentials::DefaultCredentialsChain;
use aws_config::ecs::EcsCredentialsProvider;
use aws_config::imds::credentials::ImdsCredentialsProvider;
use aws_config::meta::credentials::CredentialsProviderChain;
use aws_config::meta::region::ProvideRegion;
use aws_config::profile::{ProfileFileCredentialsProvider, ProfileFileRegionProvider};
use aws_config::provider_config::ProviderConfig;
use aws_config::retry::RetryConfig;
use aws_config::timeout::TimeoutConfig;
use aws_config::web_identity_token::WebIdentityTokenCredentialsProvider;
use aws_config::{BehaviorVersion, Region, SdkConfig};
use aws_credential_types::Credentials;
use aws_credential_types::provider::ProvideCredentials;

use super::aws_failure::AwsFailure;
use super::bundled_roots::client_without_system_roots;

const FALLBACK_REGION: &str = "us-east-1";
const ATTEMPT_TIMEOUT: Duration = Duration::from_secs(30);
const IDENTITY_TIMEOUT: Duration = Duration::from_secs(2);

/// The region and the credentials of a run, resolved once.
pub struct AwsSession {
    pub region: String,
    pub connection: Result<Connection, AwsFailure>,
}

pub struct Connection {
    pub ssm: aws_sdk_ssm::Client,
    sts: aws_sdk_sts::Client,
    account: Option<String>,
}

impl AwsSession {
    pub async fn open(profile: Option<&str>) -> Self {
        let region = resolve_region(profile).await;
        let connection = resolve_credentials(profile, &region)
            .await
            .map_err(|error| AwsFailure::of_credentials(&error, profile));
        let connection = match connection {
            Ok(credentials) => Ok(connect(&region, credentials).await),
            Err(failure) => Err(failure),
        };
        Self { region, connection }
    }

    pub async fn account(&self) -> Option<String> {
        let connection = self.connection.as_ref().ok()?;
        if let Some(account) = &connection.account {
            return Some(account.clone());
        }
        let identity = connection.sts.get_caller_identity().send().await.ok()?;
        identity.account().map(str::to_owned)
    }
}

async fn connect(region: &str, credentials: Credentials) -> Connection {
    let account = credentials
        .account_id()
        .map(|it| it.as_str().to_owned())
        .filter(|it| !it.is_empty());
    let mut defaults = aws_config::defaults(BehaviorVersion::latest());
    if let Some(client) = client_without_system_roots() {
        defaults = defaults.http_client(client);
    }
    let config: SdkConfig = defaults
        .region(Region::new(region.to_owned()))
        .credentials_provider(credentials)
        .timeout_config(
            TimeoutConfig::builder()
                .operation_attempt_timeout(ATTEMPT_TIMEOUT)
                .build(),
        )
        .load()
        .await;
    let sts = aws_sdk_sts::config::Builder::from(&config)
        .retry_config(RetryConfig::disabled())
        .timeout_config(
            TimeoutConfig::builder()
                .operation_timeout(IDENTITY_TIMEOUT)
                .build(),
        )
        .build();
    Connection {
        ssm: aws_sdk_ssm::Client::new(&config),
        sts: aws_sdk_sts::Client::from_conf(sts),
        account,
    }
}

fn provider_config(region: &Region) -> ProviderConfig {
    let settings = ProviderConfig::without_region().with_region(Some(region.clone()));
    let Some(client) = client_without_system_roots() else {
        return settings;
    };
    settings.with_http_client(client)
}

fn environment(name: &str) -> Option<String> {
    env::var(name).ok().filter(|value| !value.is_empty())
}

async fn resolve_region(profile: Option<&str>) -> String {
    if let Some(region) = environment("AWS_REGION").or_else(|| environment("AWS_DEFAULT_REGION")) {
        return region;
    }
    let mut files = ProfileFileRegionProvider::builder();
    if let Some(profile) = profile {
        files = files.profile_name(profile);
    }
    files
        .build()
        .region()
        .await
        .map_or_else(|| FALLBACK_REGION.to_owned(), |region| region.to_string())
}

/// A chosen profile wins over keys in the environment, as in the AWS SDK for
/// JavaScript.
async fn resolve_credentials(
    profile: Option<&str>,
    region: &str,
) -> Result<Credentials, aws_credential_types::provider::error::CredentialsError> {
    let region = Region::new(region.to_owned());
    let Some(profile) = profile
        .map(str::to_owned)
        .or_else(|| environment("AWS_PROFILE"))
    else {
        let chain = DefaultCredentialsChain::builder()
            .configure(provider_config(&region))
            .region(region)
            .build()
            .await;
        return chain.provide_credentials().await;
    };
    let settings = provider_config(&region);
    let files = ProfileFileCredentialsProvider::builder()
        .configure(&settings)
        .profile_name(profile)
        .build();
    CredentialsProviderChain::first_try("Profile", files)
        .or_else(
            "WebIdentity",
            WebIdentityTokenCredentialsProvider::builder()
                .configure(&settings)
                .build(),
        )
        .or_else(
            "Ecs",
            EcsCredentialsProvider::builder()
                .configure(&settings)
                .build(),
        )
        .or_else(
            "Imds",
            ImdsCredentialsProvider::builder()
                .configure(&settings)
                .build(),
        )
        .provide_credentials()
        .await
}
