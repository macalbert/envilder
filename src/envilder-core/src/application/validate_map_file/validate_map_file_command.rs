use crate::domain::map_file_validator::MapFileValidationContext;

pub struct ValidateMapFileCommand {
    pub map_path: String,
    pub content: String,
    pub context: MapFileValidationContext,
}
