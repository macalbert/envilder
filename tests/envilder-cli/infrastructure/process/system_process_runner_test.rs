#![allow(non_snake_case)]

//! Real child processes, so each platform runs its own cases.

use std::sync::{Mutex, MutexGuard, PoisonError};

use envilder_cli::domain::ports::process_runner::{ProcessError, ProcessRequest, ProcessRunner};
use envilder_cli::infrastructure::process::system_process_runner::SystemProcessRunner;
use envilder_core::domain::exec_exit_code::ChildExit;

/// One at a time: a signal sent to the tests reaches every runner, and a
/// script still open for writing cannot start.
fn alone() -> MutexGuard<'static, ()> {
    static PROCESSES: Mutex<()> = Mutex::new(());
    PROCESSES.lock().unwrap_or_else(PoisonError::into_inner)
}

fn run(
    program: &str,
    arguments: &[&str],
    added: &[(&str, &str)],
) -> Result<ChildExit, ProcessError> {
    let arguments: Vec<String> = arguments.iter().map(|it| (*it).to_owned()).collect();
    let added: Vec<(String, String)> = added
        .iter()
        .map(|(name, value)| ((*name).to_owned(), (*value).to_owned()))
        .collect();
    let _alone = alone();
    SystemProcessRunner.run(&ProcessRequest {
        program,
        arguments: &arguments,
        removed: &[],
        added: &added,
    })
}

#[test]
fn Should_ReportNotFound_When_TheCommandDoesNotExist() {
    // Arrange
    let program = "envilder-no-such-command";

    // Act
    let actual = run(program, &[], &[]);

    // Assert
    assert_eq!(actual, Err(ProcessError::NotFound));
}

#[cfg(unix)]
mod unix {
    use std::fs;
    use std::os::unix::fs::PermissionsExt;
    use std::path::PathBuf;

    use super::*;

    fn script(name: &str, content: &str, mode: u32) -> PathBuf {
        let _alone = alone();
        let folder = PathBuf::from(env!("CARGO_TARGET_TMPDIR")).join(name);
        fs::create_dir_all(&folder).expect("a folder");
        let path = folder.join("tool");
        fs::write(&path, content).expect("a script");
        fs::set_permissions(&path, fs::Permissions::from_mode(mode)).expect("permissions");
        path
    }

    fn sh(script: &str, added: &[(&str, &str)]) -> Result<ChildExit, ProcessError> {
        run("sh", &["-c", script], added)
    }

    #[test]
    fn Should_GiveTheChildTheAddedVariables_When_Starting() {
        // Arrange
        let added = [("ENVILDER_FAKE", "fake value")];

        // Act
        let actual = sh(r#"test "$ENVILDER_FAKE" = "fake value""#, &added);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(0)));
    }

    #[test]
    fn Should_ReportTheExitCode_When_TheChildExits() {
        // Arrange
        let script = "exit 42";

        // Act
        let actual = sh(script, &[]);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(42)));
    }

    #[test]
    fn Should_ReportTheSignal_When_ASignalEndsTheChild() {
        // Arrange
        let script = "kill -KILL $$";

        // Act
        let actual = sh(script, &[]);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Signal(9)));
    }

    #[test]
    fn Should_ForwardTheSignal_When_EnvilderIsTerminated() {
        // Arrange
        let script = "trap 'exit 7' TERM; kill -TERM $PPID; sleep 5 & wait";

        // Act
        let actual = sh(script, &[]);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(7)));
    }

    #[test]
    fn Should_SearchTheChildPath_When_TheSecretsChangeIt() {
        // Arrange
        let tool = script("child-path", "#!/bin/sh\nexit 5\n", 0o755);
        let folder = tool.parent().expect("a folder").to_string_lossy();

        // Act
        let actual = run("tool", &[], &[("PATH", &folder)]);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(5)));
    }

    #[test]
    fn Should_ReportPermissionDenied_When_TheFileIsNotExecutable() {
        // Arrange
        let tool = script("not-executable", "#!/bin/sh\n", 0o644);

        // Act
        let actual = run(&tool.to_string_lossy(), &[], &[]);

        // Assert
        assert_eq!(actual, Err(ProcessError::NotExecutable(None)));
    }

    #[test]
    fn Should_NotAskAShell_When_TheFileIsNoProgram() {
        // Arrange
        let tool = script("no-shebang", "exit 0\n", 0o755);

        // Act
        let actual = run(&tool.to_string_lossy(), &[], &[]);

        // Assert
        assert_eq!(
            actual,
            Err(ProcessError::NotExecutable(Some(
                "exec format error (ENOEXEC)".to_owned()
            )))
        );
    }
}

#[cfg(windows)]
mod windows {
    use std::fs;
    use std::path::PathBuf;

    use super::*;

    fn batch(name: &str, content: &str) -> PathBuf {
        let folder = PathBuf::from(env!("CARGO_TARGET_TMPDIR")).join(name);
        fs::create_dir_all(&folder).expect("a folder");
        fs::write(folder.join("tool.cmd"), content).expect("a batch file");
        folder
    }

    #[test]
    fn Should_ReportTheExitCode_When_TheChildExits() {
        // Arrange
        let arguments = ["/d", "/c", "exit 42"];

        // Act
        let actual = run("cmd", &arguments, &[]);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(42)));
    }

    #[test]
    fn Should_FindABatchFileOnTheChildPath_When_TheNameHasNoExtension() {
        // Arrange
        let folder = batch("batch-path", "@exit /b %ENVILDER_FAKE%\r\n");
        let folder = folder.to_string_lossy();
        let added = [("PATH", folder.as_ref()), ("ENVILDER_FAKE", "5")];

        // Act
        let actual = run("tool", &[], &added);

        // Assert
        assert_eq!(actual, Ok(ChildExit::Code(5)));
    }

    #[test]
    fn Should_ReportNotFound_When_OnlyCmdKnowsTheName() {
        // Arrange
        let program = "rem";

        // Act
        let actual = run(program, &["a b", "x&y"], &[]);

        // Assert
        assert_eq!(actual, Err(ProcessError::NotFound));
    }

    #[test]
    fn Should_ReportThatItCannotStart_When_ABatchArgumentHasALineBreak() {
        // Arrange
        let tool = batch("line-break", "@exit /b 0\r\n").join("tool.cmd");

        // Act
        let actual = run(&tool.to_string_lossy(), &["a\nb"], &[]);

        // Assert
        assert_eq!(
            actual,
            Err(ProcessError::Start(
                "the process could not be created".to_owned()
            ))
        );
    }
}
