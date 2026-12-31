use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::ports::sso_login::{LoginOutcome, LoginOutput, SsoLogin};

use super::stop::Stop;
use crate::host::Host;
use crate::terminal::console::Console;
use crate::terminal::error_presenter::{render_error, sso_login_command};
use crate::terminal::output::Output;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Attempt {
    First,
    Retry,
}

#[derive(Debug, Clone, Copy)]
enum PromptStream {
    Stdout,
    Stderr,
}

pub struct SsoRecovery<'a> {
    is_interactive: bool,
    prompt_stream: PromptStream,
    login_output: LoginOutput,
    console: &'a dyn Console,
    sign_in: &'a dyn SsoLogin,
}

impl<'a> SsoRecovery<'a> {
    pub fn on_standard_streams(host: &Host<'a>) -> Self {
        Self {
            is_interactive: host.terminal.stdout_is_tty && host.console.stdin_is_terminal(),
            prompt_stream: PromptStream::Stdout,
            login_output: LoginOutput::Inherit,
            console: host.console,
            sign_in: host.sign_in,
        }
    }

    /// Asks on stderr, so stdout may be redirected.
    pub fn keeping_stdout(host: &Host<'a>) -> Self {
        Self {
            is_interactive: host.console.stdin_is_terminal() && host.console.stderr_is_terminal(),
            prompt_stream: PromptStream::Stderr,
            login_output: LoginOutput::Stderr,
            console: host.console,
            sign_in: host.sign_in,
        }
    }

    fn confirm(&self, output: &mut Output, command: &str) -> bool {
        let question = format!("Run '{command}' now? [y/N] ");
        match self.prompt_stream {
            PromptStream::Stdout => output.write_out(&question),
            PromptStream::Stderr => output.write_err(&question),
        }
        output.flush();
        self.console.read_answer().trim().to_lowercase() == "y"
    }
}

pub fn with_sso_recovery<T>(
    output: &mut Output,
    recovery: &SsoRecovery,
    run: impl FnMut(&mut Output, Attempt) -> Result<T, Stop>,
) -> Result<T, Stop> {
    with_judged_sso_recovery(output, recovery, |_| true, run)
}

pub fn with_judged_sso_recovery<T>(
    output: &mut Output,
    recovery: &SsoRecovery,
    succeeded: impl Fn(&T) -> bool,
    mut run: impl FnMut(&mut Output, Attempt) -> Result<T, Stop>,
) -> Result<T, Stop> {
    let error = match run(output, Attempt::First) {
        Err(Stop::Error(error)) if recovery.is_interactive => error,
        outcome => return outcome,
    };
    let EnvilderError::SsoSessionExpired { profile, .. } = &error else {
        return Err(Stop::Error(error));
    };
    explain(output, &error);
    sign_in(output, recovery, profile.as_deref())?;
    let value = retry(output, &mut run)?;
    if succeeded(&value) {
        output.error_line("\u{2b50} Level cleared.");
    }
    Ok(value)
}

fn explain(output: &mut Output, error: &EnvilderError) {
    let rendered = render_error(output.palette, error);
    output.error_line(&rendered);
}

fn sign_in(output: &mut Output, recovery: &SsoRecovery, profile: Option<&str>) -> Result<(), Stop> {
    if !recovery.confirm(output, &sso_login_command(profile)) {
        return stop(
            output,
            "Skipped. Run the command above when ready, then re-run envilder.",
        );
    }
    match recovery.sign_in.login(profile, recovery.login_output) {
        LoginOutcome::Succeeded => Ok(()),
        LoginOutcome::CliNotFound => stop(
            output,
            "The AWS CLI was not found on your PATH. Install it, then run the command above.",
        ),
        LoginOutcome::Failed => stop(
            output,
            "Login did not complete. Try again, then re-run envilder.",
        ),
    }
}

fn stop(output: &mut Output, message: &str) -> Result<(), Stop> {
    output.error_line(message);
    Err(Stop::Reported)
}

fn retry<T>(
    output: &mut Output,
    run: &mut impl FnMut(&mut Output, Attempt) -> Result<T, Stop>,
) -> Result<T, Stop> {
    output.error_line("\u{1F344} 1-UP! SSO session restored.");
    output.error_line("\u{21bb} Warping back for your secrets\u{2026}");
    match run(output, Attempt::Retry) {
        Err(Stop::Error(error @ EnvilderError::SsoSessionExpired { .. })) => {
            explain(output, &error);
            Err(Stop::Reported)
        }
        outcome => outcome,
    }
}
