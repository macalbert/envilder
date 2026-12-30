use super::aws_ssm_secret_provider::AwsSsmSecretProvider;
use crate::domain::ports::secret_provider::{SecretProvider, SecretProviderFactory};

pub struct AwsSecretProviderFactory;

impl SecretProviderFactory for AwsSecretProviderFactory {
    fn create(&self, profile: Option<&str>) -> Box<dyn SecretProvider> {
        Box::new(AwsSsmSecretProvider::new(profile.map(str::to_owned)))
    }
}
