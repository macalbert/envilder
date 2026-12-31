#![allow(dead_code)]

use std::cell::RefCell;
use std::collections::HashMap;

use envilder_core::domain::ports::file_store::{FileError, FileStore};
use envilder_core::domain::ports::map_file_reader::MapFileReader;

#[derive(Default)]
pub struct InMemoryFiles(pub RefCell<HashMap<String, String>>);

impl InMemoryFiles {
    pub fn put(&self, path: &str, content: &str) {
        self.0
            .borrow_mut()
            .insert(path.to_owned(), content.to_owned());
    }

    pub fn get(&self, path: &str) -> Option<String> {
        self.0.borrow().get(path).cloned()
    }
}

impl MapFileReader for InMemoryFiles {
    fn read(&self, path: &str) -> Option<String> {
        self.get(path)
    }

    fn exists(&self, path: &str) -> bool {
        self.0.borrow().contains_key(path)
    }
}

impl FileStore for InMemoryFiles {
    fn load(&self, path: &str) -> Result<String, FileError> {
        self.get(path)
            .ok_or_else(|| FileError::NotFound(format!("no file {path}")))
    }

    fn save(&self, path: &str, content: &str) -> Result<(), FileError> {
        self.put(path, content);
        Ok(())
    }

    fn remove(&self, path: &str) -> Result<(), FileError> {
        self.0.borrow_mut().remove(path);
        Ok(())
    }
}
