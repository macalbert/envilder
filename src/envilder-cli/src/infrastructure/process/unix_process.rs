//! Envilder stays as the parent of the command, as the Node.js CLI does, so it
//! never replaces itself with `execvp`.

use std::io::{self, IsTerminal};
use std::os::unix::process::ExitStatusExt;
use std::process::Command;

use envilder_core::domain::exec_exit_code::ChildExit;
use rustix::io::Errno;
use rustix::process::{Pid, Signal, kill_process};
use tokio::signal::unix::{Signal as Listener, SignalKind, signal};

use super::not_created;
use crate::domain::ports::process_runner::{ProcessError, ProcessRequest};

/// Which interrupts reach the child through Envilder.
#[derive(Clone, Copy)]
enum Interrupt {
    /// The terminal already sends it to the whole process group.
    LeftToTheTerminal,
    Forwarded,
}

impl Interrupt {
    fn of_standard_input() -> Self {
        if io::stdin().is_terminal() {
            return Self::LeftToTheTerminal;
        }
        Self::Forwarded
    }
}

pub async fn supervise(request: &ProcessRequest<'_>) -> Result<ChildExit, ProcessError> {
    // Listening before the start leaves no moment where a signal ends Envilder
    // and leaves the child behind.
    let terminate = listen(SignalKind::terminate())?;
    let hang_up = listen(SignalKind::hangup())?;
    let interrupt = listen(SignalKind::interrupt())?;
    let interrupts = Interrupt::of_standard_input();

    // The environment is changed, never cleared: a cleared one makes the
    // standard library use `execvp`, which hands a file it cannot run to
    // `/bin/sh`.
    let mut command = Command::new(request.program);
    command.args(request.arguments);
    for name in request.removed {
        command.env_remove(name);
    }
    for (name, value) in request.added {
        command.env(name, value);
    }
    let mut child = tokio::process::Command::from(command)
        .spawn()
        .map_err(|error| start_error(&error))?;

    if let Some(pid) = child.id().and_then(|it| Pid::from_raw(it.cast_signed())) {
        tokio::spawn(forward(terminate, pid, Signal::TERM));
        tokio::spawn(forward(hang_up, pid, Signal::HUP));
        if let Interrupt::Forwarded = interrupts {
            tokio::spawn(forward(interrupt, pid, Signal::INT));
        }
    }
    let status = child.wait().await.map_err(|error| start_error(&error))?;

    Ok(match (status.code(), status.signal()) {
        (Some(code), _) => ChildExit::Code(code.into()),
        (None, Some(signal)) => ChildExit::Signal(signal.into()),
        (None, None) => ChildExit::Unknown,
    })
}

fn listen(kind: SignalKind) -> Result<Listener, ProcessError> {
    signal(kind).map_err(|_| not_created())
}

/// A failed delivery is ignored: the child is still the one to wait for.
async fn forward(mut listener: Listener, child: Pid, signal: Signal) {
    while listener.recv().await.is_some() {
        let _ = kill_process(child, signal);
    }
}

fn start_error(error: &io::Error) -> ProcessError {
    let Some(number) = Errno::from_io_error(error) else {
        return not_created();
    };
    match number {
        Errno::NOENT => ProcessError::NotFound,
        Errno::TOOBIG => ProcessError::EnvironmentTooLarge,
        Errno::AGAIN => unavailable("EAGAIN"),
        Errno::MFILE => unavailable("EMFILE"),
        Errno::NFILE => unavailable("ENFILE"),
        Errno::NOMEM => unavailable("ENOMEM"),
        Errno::ACCESS => ProcessError::NotExecutable(None),
        Errno::TXTBSY => refused("text file busy", "ETXTBSY"),
        Errno::LOOP => refused("too many levels of symbolic links", "ELOOP"),
        Errno::NOEXEC => refused("exec format error", "ENOEXEC"),
        Errno::ISDIR => refused("is a directory", "EISDIR"),
        Errno::NOTDIR => refused("a path component is not a directory", "ENOTDIR"),
        Errno::NAMETOOLONG => refused("file name too long", "ENAMETOOLONG"),
        Errno::PERM => refused("the operating system refused to run it", "EPERM"),
        other => ProcessError::NotExecutable(Some(format!(
            "the operating system refused to run it (error {})",
            other.raw_os_error()
        ))),
    }
}

fn unavailable(code: &str) -> ProcessError {
    ProcessError::Start(format!("system resources unavailable ({code})"))
}

fn refused(reason: &str, code: &str) -> ProcessError {
    ProcessError::NotExecutable(Some(format!("{reason} ({code})")))
}
