use super::map_file_reader::MapFileReader;

/// Why a file operation failed, worded as the message shows it.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum FileError {
    NotFound(String),
    Other(String),
}

impl FileError {
    pub fn reason(&self) -> &str {
        match self {
            Self::NotFound(reason) | Self::Other(reason) => reason,
        }
    }
}

pub trait FileStore: MapFileReader {
    fn load(&self, path: &str) -> Result<String, FileError>;
    fn save(&self, path: &str, content: &str) -> Result<(), FileError>;
    fn remove(&self, path: &str) -> Result<(), FileError>;
}
