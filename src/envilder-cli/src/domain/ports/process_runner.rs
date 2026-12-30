use envilder_core::domain::exec_exit_code::ChildExit;

pub struct ProcessRequest<'a> {
    pub program: &'a str,
    pub arguments: &'a [String],
    pub removed: &'a [String],
    pub added: &'a [(String, String)],
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ProcessError {
    NotFound,
    NotExecutable(Option<String>),
    Start(String),
    EnvironmentTooLarge,
}

pub trait ProcessRunner {
    fn inherited_names(&self) -> Vec<String>;

    fn run(&self, request: &ProcessRequest) -> Result<ChildExit, ProcessError>;
}
