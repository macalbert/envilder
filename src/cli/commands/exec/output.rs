use envilder_core::application::exec_with_secrets::exec_with_secrets_command_handler::ExecEvent;
use envilder_core::domain::envilder_error::EnvilderError;
use envilder_core::domain::github_actions::{inert_log_line, mask_command};

use super::definition::ENVILDER_FAILURE;
use crate::commands::shared::resolved_secrets::resolved_lines;
use crate::commands::shared::stop::Stop;
use crate::host::Host;
use crate::terminal::error_presenter::render_error;
use crate::terminal::output::Output;
use crate::terminal::style::Palette;

const NOT_EXECUTABLE: i32 = 126;
const NOT_FOUND: i32 = 127;

#[derive(Clone, Copy)]
pub enum Log {
    Plain,
    GitHubActions,
}

impl Log {
    pub fn of(host: &Host) -> Self {
        match (host.environment)("GITHUB_ACTIONS").as_deref() {
            Some("true") => Self::GitHubActions,
            _ => Self::Plain,
        }
    }

    pub fn message(self, output: &mut Output, message: &str) {
        match self {
            Self::Plain => output.error_line(message),
            Self::GitHubActions => output.error_line(&inert_log_line(message)),
        }
    }

    fn mask(self, output: &mut Output, value: &str) -> Result<(), EnvilderError> {
        match self {
            Self::Plain => Ok(()),
            Self::GitHubActions => {
                output
                    .deliver_error_line(&mask_command(value))
                    .map_err(|error| {
                        EnvilderError::SecretOperation(format!("Cannot mask the secrets: {error}"))
                    })
            }
        }
    }

    pub fn event(self, output: &mut Output, event: ExecEvent) -> Result<(), EnvilderError> {
        match event {
            ExecEvent::Mask(value) => return self.mask(output, value),
            ExecEvent::Warning(message) | ExecEvent::Summary(message) => {
                self.message(output, message);
            }
            ExecEvent::ResolvedBeforeFailing([]) => {}
            ExecEvent::ResolvedBeforeFailing(resolved) => {
                for line in resolved_lines(output.palette, resolved) {
                    self.message(output, &line);
                }
            }
        }
        Ok(())
    }
}

pub fn report_failure(output: &mut Output, log: Log, stop: Stop) -> i32 {
    let palette = output.palette;
    let (rendered, exit_code) = match stop {
        Stop::Reported | Stop::Interrupted => return ENVILDER_FAILURE,
        Stop::Error(error) => render_failure(palette, &error),
    };
    for line in rendered.split('\n') {
        log.message(output, line);
    }
    exit_code
}

fn render_failure(palette: Palette, error: &EnvilderError) -> (String, i32) {
    match error {
        EnvilderError::CommandNotFound(message) => (palette.red(message), NOT_FOUND),
        EnvilderError::CommandNotExecutable(message) => (palette.red(message), NOT_EXECUTABLE),
        _ => (render_error(palette, error), ENVILDER_FAILURE),
    }
}

pub fn reject(output: &mut Output, message: &str) -> i32 {
    let message = output.palette.red(message);
    output.error_line(&message);
    ENVILDER_FAILURE
}
