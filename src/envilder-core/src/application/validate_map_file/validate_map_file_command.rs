use crate::domain::map_file_validator::MapFileValidationContext;

pub struct ValidateMapFileCommand {
    /// Only names the file in messages: the caller already read it.
    pub map_path: String,
    pub content: String,
    pub context: MapFileValidationContext,
}
