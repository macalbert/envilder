use envilder_core::domain::exec_exit_code::ChildExit;

/// A command and what its environment changes over the inherited one.
pub struct ProcessRequest<'a> {
    pub program: &'a str,
    pub arguments: &'a [String],
    pub removed: &'a [String],
    pub added: &'a [(String, String)],
}

/// Why a command did not start.
#[derive(Debug, Clone, PartialEq, Eq)]
pub enum ProcessError {
    NotFound,
    /// The reason, unless permission to run it was denied.
    NotExecutable(Option<String>),
    /// What Envilder lacked to start it.
    Start(String),
    EnvironmentTooLarge,
}

pub trait ProcessRunner {
    fn inherited_names(&self) -> Vec<String>;

    /// Starts the command with the standard streams of Envilder, and waits
    /// for it, forwarding the signals that ask Envilder to stop.
    fn run(&self, request: &ProcessRequest) -> Result<ChildExit, ProcessError>;
}
