#![allow(dead_code)]

use std::cell::RefCell;
use std::collections::HashMap;
use std::io::{self, Write};
use std::rc::Rc;

use envilder_cli::domain::hidden_line::HiddenLineOutcome;
use envilder_cli::domain::ports::console::Console;
use envilder_cli::domain::ports::file_store::{FileError, FileStore};
use envilder_cli::domain::ports::map_file_reader::MapFileReader;
use envilder_cli::domain::ports::process_runner::{ProcessError, ProcessRequest, ProcessRunner};
use envilder_cli::domain::ports::secret_provider::{
    ProviderChoice, ProviderError, ProviderIdentity, SecretExistence, SecretProvider,
    SecretProviderFactory,
};
use envilder_cli::domain::ports::sso_login::{LoginOutcome, LoginOutput, SsoLogin};
use envilder_cli::run::{Host, Streams, run};
use envilder_cli::style::Terminal;
use envilder_core::domain::exec_exit_code::ChildExit;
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

struct InMemorySecrets {
    vault: Rc<Vault>,
    identity: Option<ProviderIdentity>,
    failure: Option<ProviderError>,
}

impl SecretProvider for InMemorySecrets {
    fn identity(&self) -> Option<ProviderIdentity> {
        self.identity.clone()
    }

    fn get_secrets(&self, paths: &[String]) -> Vec<Result<Option<String>, ProviderError>> {
        paths
            .iter()
            .map(|path| match self.failure.clone() {
                Some(failure) => Err(failure),
                None => Ok(self.vault.secrets.borrow().get(path).cloned()),
            })
            .collect()
    }

    fn set_secrets(&self, secrets: &[(String, String)]) -> Vec<Result<(), ProviderError>> {
        secrets
            .iter()
            .map(|(path, value)| {
                if let Some(failure) = self.failure.clone() {
                    return Err(failure);
                }
                self.vault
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
        if let Some(failure) = self.failure.clone() {
            return Err(failure);
        }
        Ok(paths
            .iter()
            .map(|path| {
                let status = match self.vault.secrets.borrow().contains_key(path) {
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
        Ok(Box::new(InMemorySecrets {
            vault: Rc::clone(&self.0),
            identity,
            failure: self.0.failure.borrow().clone(),
        }))
    }
}

#[derive(Default)]
pub struct CliRun {
    pub terminal: Terminal,
    pub environment: HashMap<&'static str, &'static str>,
    pub files: InMemoryFiles,
    pub vault: Rc<Vault>,
    pub processes: FakeProcesses,
    pub console: FakeConsole,
    pub sign_in: FakeSignIn,
    pub is_stderr_closed: bool,
}

struct ClosedPipe;

impl Write for ClosedPipe {
    fn write(&mut self, _: &[u8]) -> io::Result<usize> {
        Err(io::ErrorKind::BrokenPipe.into())
    }

    fn flush(&mut self) -> io::Result<()> {
        Err(io::ErrorKind::BrokenPipe.into())
    }
}

pub struct Outcome {
    pub exit_code: i32,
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

    pub fn with_expired_sso_session(mut self, profile: Option<&str>) -> Self {
        self.sign_in.vault = Rc::clone(&self.vault);
        *self.vault.failure.borrow_mut() = Some(ProviderError::SsoSessionExpired {
            profile: profile.map(str::to_owned),
        });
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
            processes: &self.processes,
            console: &self.console,
            sign_in: &self.sign_in,
        };
        let (mut stdout, mut stderr) = (Vec::new(), Vec::new());
        let err: &mut dyn Write = match self.is_stderr_closed {
            true => &mut ClosedPipe,
            false => &mut stderr,
        };
        let exit_code = run(
            &host,
            Streams {
                out: &mut stdout,
                err,
            },
        );
        Outcome {
            exit_code,
            stdout: String::from_utf8(stdout).expect("stdout is UTF-8"),
            stderr: String::from_utf8(stderr).expect("stderr is UTF-8"),
        }
    }
}

#[derive(Default)]
pub struct FakeProcesses {
    pub inherited: Vec<String>,
    pub result: RefCell<Option<Result<ChildExit, ProcessError>>>,
    pub started: RefCell<Vec<StartedProcess>>,
}

#[derive(Debug, Clone, PartialEq)]
pub struct StartedProcess {
    pub program: String,
    pub arguments: Vec<String>,
    pub removed: Vec<String>,
    pub added: Vec<(String, String)>,
}

impl ProcessRunner for FakeProcesses {
    fn inherited_names(&self) -> Vec<String> {
        self.inherited.clone()
    }

    fn run(&self, request: &ProcessRequest) -> Result<ChildExit, ProcessError> {
        self.started.borrow_mut().push(StartedProcess {
            program: request.program.to_owned(),
            arguments: request.arguments.to_vec(),
            removed: request.removed.to_vec(),
            added: request.added.to_vec(),
        });
        self.result
            .borrow()
            .clone()
            .unwrap_or(Ok(ChildExit::Code(0)))
    }
}

#[derive(Default)]
pub struct FakeConsole {
    pub is_stdin_terminal: bool,
    pub is_stderr_terminal: bool,
    pub answer: String,
    pub hidden_line: Option<HiddenLineOutcome>,
}

impl Console for FakeConsole {
    fn stdin_is_terminal(&self) -> bool {
        self.is_stdin_terminal
    }

    fn stderr_is_terminal(&self) -> bool {
        self.is_stderr_terminal
    }

    fn read_answer(&self) -> String {
        self.answer.clone()
    }

    fn read_hidden_line(&self, ask: &mut dyn FnMut()) -> HiddenLineOutcome {
        ask();
        self.hidden_line
            .clone()
            .expect("a hidden line was not expected")
    }
}

#[derive(Default)]
pub struct FakeSignIn {
    pub outcome: Option<LoginOutcome>,
    pub leaves_session_expired: bool,
    pub calls: RefCell<Vec<(Option<String>, LoginOutput)>>,
    pub vault: Rc<Vault>,
}

impl SsoLogin for FakeSignIn {
    fn login(&self, profile: Option<&str>, output: LoginOutput) -> LoginOutcome {
        self.calls
            .borrow_mut()
            .push((profile.map(str::to_owned), output));
        let outcome = self.outcome.unwrap_or(LoginOutcome::Succeeded);
        if outcome == LoginOutcome::Succeeded && !self.leaves_session_expired {
            self.vault.failure.borrow_mut().take();
        }
        outcome
    }
}
