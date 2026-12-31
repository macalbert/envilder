use super::aws::aws_ssm_secret_provider::AwsSsmSecretProvider;
use super::azure::azure_secret_provider_factory::azure_secret_provider;
use crate::domain::ports::secret_provider::{
    ProviderChoice, SecretProvider, SecretProviderFactory,
};

pub struct CloudSecretProviderFactory;

impl SecretProviderFactory for CloudSecretProviderFactory {
    fn create(&self, choice: ProviderChoice) -> Result<Box<dyn SecretProvider>, String> {
        match choice {
            ProviderChoice::Aws { profile } => Ok(Box::new(AwsSsmSecretProvider::new(
                profile.map(str::to_owned),
            ))),
            ProviderChoice::Azure { vault_url } => azure_secret_provider(vault_url),
        }
    }
}
