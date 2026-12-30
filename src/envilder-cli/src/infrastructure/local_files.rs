use std::fs;
use std::io;
use std::path::Path;

use crate::domain::ports::file_store::{FileError, FileStore};
use crate::domain::ports::map_file_reader::MapFileReader;

pub struct LocalFiles;

impl MapFileReader for LocalFiles {
    fn read(&self, path: &str) -> Option<String> {
        self.load(path).ok()
    }

    fn exists(&self, path: &str) -> bool {
        Path::new(path).exists()
    }
}

impl FileStore for LocalFiles {
    fn load(&self, path: &str) -> Result<String, FileError> {
        let bytes = fs::read(path).map_err(|error| describe(&error, "open", path))?;
        Ok(String::from_utf8_lossy(&bytes).into_owned())
    }

    fn save(&self, path: &str, content: &str) -> Result<(), FileError> {
        fs::write(path, content).map_err(|error| describe(&error, "open", path))
    }

    fn remove(&self, path: &str) -> Result<(), FileError> {
        fs::remove_file(path).map_err(|error| describe(&error, "unlink", path))
    }
}

/// The common failures are worded as Node.js words them.
fn describe(error: &io::Error, operation: &str, path: &str) -> FileError {
    let absolute = std::path::absolute(path)
        .map(|it| it.display().to_string())
        .unwrap_or_else(|_| path.to_owned());
    let worded = |code: &str| format!("{code}, {operation} '{absolute}'");
    match error.kind() {
        io::ErrorKind::NotFound => FileError::NotFound(worded("ENOENT: no such file or directory")),
        io::ErrorKind::PermissionDenied => FileError::Other(worded("EACCES: permission denied")),
        io::ErrorKind::IsADirectory => {
            FileError::Other("EISDIR: illegal operation on a directory, read".to_owned())
        }
        _ => FileError::Other(error.to_string()),
    }
}
