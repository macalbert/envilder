use envilder_core::application::validate_map_file::validate_map_file_command as core_command;
use envilder_core::application::validate_map_file::validate_map_file_command_handler as core_handler;
use envilder_core::domain::map_file_validator::{MapFileValidationContext, MapFileViolation};

use super::validate_map_file_command::ValidateMapFileCommand;
use crate::domain::cli_error::CliError;
use crate::domain::ports::map_file_reader::MapFileReader;
use crate::domain::supported_providers::SUPPORTED_PROVIDERS;

pub struct ValidateMapFileCommandHandler<'a> {
    map_files: &'a dyn MapFileReader,
}

impl<'a> ValidateMapFileCommandHandler<'a> {
    pub fn new(map_files: &'a dyn MapFileReader) -> Self {
        Self { map_files }
    }

    pub fn handle(
        &self,
        command: ValidateMapFileCommand,
    ) -> Result<Vec<MapFileViolation>, CliError> {
        let content = self.map_files.read(&command.map_path).ok_or_else(|| {
            CliError::EnvironmentFile(format!("Failed to read map file: {}", command.map_path))
        })?;
        let validation = core_command::ValidateMapFileCommand {
            map_path: command.map_path,
            content,
            context: MapFileValidationContext {
                overrides: command.overrides,
                supported_providers: SUPPORTED_PROVIDERS.map(str::to_owned).to_vec(),
            },
        };
        Ok(core_handler::ValidateMapFileCommandHandler.handle(&validation))
    }
}
