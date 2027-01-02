pub trait MapFileReader {
    fn read(&self, path: &str) -> Option<String>;

    fn exists(&self, path: &str) -> bool;
}
