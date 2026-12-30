use std::env;

use envilder_core::domain::exec_exit_code::ChildExit;

use crate::domain::ports::process_runner::{ProcessError, ProcessRequest, ProcessRunner};

#[cfg(unix)]
#[path = "unix_process.rs"]
mod platform;
#[cfg(windows)]
#[path = "windows_process.rs"]
mod platform;

const NOT_CREATED: &str = "the process could not be created";

/// Starts a child process without a shell, sharing the standard streams.
pub struct SystemProcessRunner;

impl ProcessRunner for SystemProcessRunner {
    fn inherited_names(&self) -> Vec<String> {
        env::vars_os()
            .map(|(name, _)| name.to_string_lossy().into_owned())
            .collect()
    }

    fn run(&self, request: &ProcessRequest) -> Result<ChildExit, ProcessError> {
        let runtime = tokio::runtime::Builder::new_current_thread()
            .enable_all()
            .build()
            .map_err(|_| not_created())?;
        runtime.block_on(platform::supervise(request))
    }
}

fn not_created() -> ProcessError {
    ProcessError::Start(NOT_CREATED.to_owned())
}
