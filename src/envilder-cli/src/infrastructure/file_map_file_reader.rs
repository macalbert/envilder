use std::fs;
use std::path::Path;

use crate::domain::ports::map_file_reader::MapFileReader;

pub struct FileMapFileReader;

impl MapFileReader for FileMapFileReader {
    fn read(&self, path: &str) -> Option<String> {
        let bytes = fs::read(path).ok()?;
        Some(String::from_utf8_lossy(&bytes).into_owned())
    }

    fn exists(&self, path: &str) -> bool {
        Path::new(path).exists()
    }
}
