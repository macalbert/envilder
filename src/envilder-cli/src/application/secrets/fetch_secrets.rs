use crate::application::map_file::read_map_file::Mapping;
use crate::domain::cli_error::CliError;
use crate::domain::ports::secret_provider::SecretProvider;
use crate::domain::secret_outcome::SecretOutcome;

/// One outcome per mapping, in their order.
pub fn fetch_secrets(
    provider: &dyn SecretProvider,
    mappings: &[Mapping],
) -> Result<Vec<SecretOutcome>, CliError> {
    let paths: Vec<String> = mappings.iter().map(|it| it.path.clone()).collect();
    mappings
        .iter()
        .zip(provider.get_secrets(&paths))
        .map(|(mapping, fetched)| SecretOutcome::of(&mapping.variable, &mapping.path, fetched))
        .collect()
}
