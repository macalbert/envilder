use envilder_core::domain::map_file_validator::ProviderOverrides;

#[derive(Debug, Default)]
pub struct ValidateMapFileCommand {
    pub map_path: String,
    pub overrides: ProviderOverrides,
}
