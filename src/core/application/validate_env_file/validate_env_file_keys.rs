use crate::domain::env_file_comparison::{EnvFileKeyComparison, compare_env_file_keys};

use super::env_file::read_env_file_entries;
use crate::application::map_file::read_map_file::read_map_file_mappings;
use crate::domain::envilder_error::EnvilderError;
use crate::domain::ports::file_store::FileStore;

pub fn validate_env_file_keys(
    files: &dyn FileStore,
    map_path: &str,
    env_file_path: &str,
) -> Result<EnvFileKeyComparison, EnvilderError> {
    let declared: Vec<String> = read_map_file_mappings(files, map_path)?
        .into_iter()
        .map(|it| it.variable)
        .collect();
    let assigned: Vec<String> = read_env_file_entries(files, env_file_path)?
        .into_iter()
        .map(|it| it.key)
        .collect();
    Ok(compare_env_file_keys(&declared, &assigned))
}
