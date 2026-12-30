#![allow(dead_code)]

use std::cell::RefCell;
use std::collections::HashMap;
use std::rc::Rc;

use envilder_cli::apps::cli::run::{Host, Streams, run};
use envilder_cli::apps::cli::style::Terminal;
use envilder_cli::domain::ports::file_store::{FileError, FileStore};
use envilder_cli::domain::ports::map_file_reader::MapFileReader;
use envilder_cli::domain::ports::secret_provider::{
    ProviderChoice, ProviderError, ProviderIdentity, SecretExistence, SecretProvider,
    SecretProviderFactory,
};
use envilder_core::domain::secret_existence::SecretExistenceStatus;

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

#[derive(Default)]
pub struct Vault {
    pub secrets: RefCell<HashMap<String, String>>,
    pub failure: RefCell<Option<ProviderError>>,
}

struct InMemorySecrets(Rc<Vault>, Option<ProviderIdentity>);

impl SecretProvider for InMemorySecrets {
    fn identity(&self) -> Option<ProviderIdentity> {
        self.1.clone()
    }

    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>> {
        paths
            .iter()
            .map(|path| match self.0.failure.borrow().clone() {
                Some(failure) => Err(failure),
                None => Ok(self.0.secrets.borrow().get(path).cloned()),
            })
            .collect()
    }

    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>> {
        secrets
            .iter()
            .map(|(path, value)| {
                if let Some(failure) = self.0.failure.borrow().clone() {
                    return Err(failure);
                }
                self.0
                    .secrets
                    .borrow_mut()
                    .insert(path.clone(), value.clone());
                Ok(())
            })
            .collect()
    }

    fn check_secrets_exist(
        &self,
        paths: &[String],
    ) -> Result<HashMap<String, SecretExistence>, ProviderError> {
        Ok(paths
            .iter()
            .map(|path| {
                let status = match self.0.secrets.borrow().contains_key(path) {
                    true => SecretExistenceStatus::Exists,
                    false => SecretExistenceStatus::Missing,
                };
                let existence = SecretExistence {
                    status,
                    reason: None,
                };
                (path.clone(), existence)
            })
            .collect())
    }
}

pub struct InMemoryProviders(pub Rc<Vault>);

impl SecretProviderFactory for InMemoryProviders {
    fn create(&self, choice: ProviderChoice) -> Result<Box<dyn SecretProvider>, String> {
        let identity = matches!(choice, ProviderChoice::Aws { .. }).then(|| ProviderIdentity {
            account: Some("000000000000".to_owned()),
            region: Some("us-east-1".to_owned()),
        });
        Ok(Box::new(InMemorySecrets(Rc::clone(&self.0), identity)))
    }
}

#[derive(Default)]
pub struct CliRun {
    pub terminal: Terminal,
    pub environment: HashMap<&'static str, &'static str>,
    pub files: InMemoryFiles,
    pub vault: Rc<Vault>,
}

pub struct Outcome {
    pub exit_code: u8,
    pub stdout: String,
    pub stderr: String,
}

impl CliRun {
    pub fn with_map_file(content: &str) -> Self {
        let cli = Self::default();
        cli.files.put("envilder.json", content);
        cli
    }

    pub fn with_secret(self, path: &str, value: &str) -> Self {
        self.vault
            .secrets
            .borrow_mut()
            .insert(path.to_owned(), value.to_owned());
        self
    }

    pub fn secret(&self, path: &str) -> Option<String> {
        self.vault.secrets.borrow().get(path).cloned()
    }

    pub fn run(&self, arguments: &[&str]) -> Outcome {
        let arguments: Vec<String> = arguments.iter().map(|it| (*it).to_owned()).collect();
        let environment = |name: &str| self.environment.get(name).map(|it| (*it).to_owned());
        let providers = InMemoryProviders(Rc::clone(&self.vault));
        let host = Host {
            arguments: &arguments,
            terminal: self.terminal,
            environment: &environment,
            files: &self.files,
            providers: &providers,
        };
        let (mut stdout, mut stderr) = (Vec::new(), Vec::new());
        let exit_code = run(
            &host,
            Streams {
                out: &mut stdout,
                err: &mut stderr,
            },
        );
        Outcome {
            exit_code,
            stdout: String::from_utf8(stdout).expect("stdout is UTF-8"),
            stderr: String::from_utf8(stderr).expect("stderr is UTF-8"),
        }
    }
}
