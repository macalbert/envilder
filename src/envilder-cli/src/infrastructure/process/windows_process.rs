use std::env;
use std::fs::File;
use std::io::{self, IsTerminal, Read};
use std::os::windows::process::CommandExt;
use std::path::Path;
use std::process::Command;

use envilder_core::domain::exec_exit_code::ChildExit;
use tokio::process::Child;
use win32job::{ExtendedLimitInfo, Job};

use super::not_created;
use crate::domain::ports::process_runner::{ProcessError, ProcessRequest};
use crate::infrastructure::process::windows_launch::{Launch, Search, plan};

const DEFAULT_PATH_EXTENSIONS: &str = ".EXE;.CMD;.BAT;.COM";
const SHEBANG_BYTES: u64 = 150;
const INTERRUPTED: i64 = 2;
const KILLED: i64 = 9;

pub async fn supervise(request: &ProcessRequest<'_>) -> Result<ChildExit, ProcessError> {
    let launch = launch_of(request)?;
    let mut command = command_of(&launch);
    for name in request.removed {
        command.env_remove(name);
    }
    for (name, value) in request.added {
        command.env(name, value);
    }

    let mut interrupt = tokio::signal::windows::ctrl_c().map_err(|_| not_created())?;
    let mut close = tokio::signal::windows::ctrl_close().map_err(|_| not_created())?;
    let mut child = tokio::process::Command::from(command)
        .spawn()
        .map_err(|error| start_error(&error))?;
    let _job = tie_to_envilder(&child);

    // A console sends Ctrl+C to the command too, so Envilder only stays alive.
    let interrupts_the_child = !io::stdin().is_terminal();
    let exit = loop {
        tokio::select! {
            status = child.wait() => {
                break status.map_err(|error| start_error(&error))?;
            }
            _ = interrupt.recv() => {
                if interrupts_the_child {
                    return Ok(end(&mut child, INTERRUPTED).await);
                }
            }
            _ = close.recv() => return Ok(end(&mut child, KILLED).await),
        }
    };

    let Some(code) = exit.code() else {
        return Ok(ChildExit::Unknown);
    };
    if let (
        1,
        Launch::Shell {
            is_resolved: false, ..
        },
    ) = (code, &launch)
    {
        return Err(ProcessError::NotFound);
    }
    Ok(ChildExit::Code(code.cast_unsigned().into()))
}

async fn end(child: &mut Child, signal: i64) -> ChildExit {
    let _ = child.kill().await;
    ChildExit::Signal(signal)
}

/// As libuv does: the command dies when Envilder is killed. Without a job the
/// command still runs.
fn tie_to_envilder(child: &Child) -> Option<Job> {
    let mut limits = ExtendedLimitInfo::new();
    limits
        .limit_kill_on_job_close()
        .limit_breakaway_ok()
        .limit_silent_breakaway_ok();
    let job = Job::create_with_limit_info(&mut limits).ok()?;
    job.assign_process(child.raw_handle()? as isize).ok()?;
    Some(job)
}

/// The value the child will see, or the one of Envilder.
fn child_variable(request: &ProcessRequest, name: &str) -> String {
    request
        .added
        .iter()
        .find(|(added, _)| added.eq_ignore_ascii_case(name))
        .map(|(_, value)| value.clone())
        .or_else(|| env::var_os(name).map(|it| it.to_string_lossy().into_owned()))
        .unwrap_or_default()
}

fn launch_of(request: &ProcessRequest) -> Result<Launch, ProcessError> {
    let path = child_variable(request, "PATH");
    let mut path_extensions = child_variable(request, "PATHEXT");
    if path_extensions.is_empty() {
        path_extensions = DEFAULT_PATH_EXTENSIONS.to_owned();
    }
    let current_directory = env::current_dir().map_err(|_| not_created())?;
    let search = Search {
        path: &path,
        path_extensions: &path_extensions,
        current_directory: &current_directory.to_string_lossy(),
        is_file: &Path::is_file,
        read_start: &read_start,
    };
    plan(request.program, request.arguments, &search).map_err(|_| not_created())
}

fn read_start(path: &Path) -> Option<Vec<u8>> {
    let mut start = Vec::new();
    File::open(path)
        .ok()?
        .take(SHEBANG_BYTES)
        .read_to_end(&mut start)
        .ok()?;
    Some(start)
}

fn command_of(launch: &Launch) -> Command {
    match launch {
        Launch::Program { path, arguments } => {
            let mut command = Command::new(path);
            command.args(arguments);
            command
        }
        Launch::Shell { command_line, .. } => {
            let shell = env::var_os("comspec").unwrap_or_else(|| "cmd.exe".into());
            let mut command = Command::new(shell);
            for option in ["/d", "/e:on", "/v:off", "/s", "/c"] {
                command.raw_arg(option);
            }
            command.raw_arg(format!("\"{command_line}\""));
            command
        }
    }
}

/// The codes libuv names for the failures of `CreateProcess`.
fn start_error(error: &io::Error) -> ProcessError {
    match error.raw_os_error() {
        Some(2 | 3) => ProcessError::NotFound,
        Some(5) => refused("EPERM"),
        Some(740) => ProcessError::NotExecutable(None),
        Some(193) => refused("EFTYPE"),
        Some(206) => ProcessError::NotExecutable(Some("file name too long (ENAMETOOLONG)".into())),
        Some(4) => unavailable("EMFILE"),
        Some(8 | 14) => unavailable("ENOMEM"),
        Some(number) => refused(&format!("error {number}")),
        None => not_created(),
    }
}

fn unavailable(code: &str) -> ProcessError {
    ProcessError::Start(format!("system resources unavailable ({code})"))
}

fn refused(code: &str) -> ProcessError {
    ProcessError::NotExecutable(Some(format!(
        "the operating system refused to run it ({code})"
    )))
}
