use crate::domain::cli_error::CliError;
use crate::domain::hidden_line::HiddenLineOutcome;
use crate::output::Output;
use crate::provider_setup::Stop;
use crate::run::Host;

/// Some CI runners attach a terminal that nobody answers.
pub fn can_ask_for_value(host: &Host) -> bool {
    let is_ci = (host.environment)("CI").is_some_and(|it| !it.is_empty());
    host.console.stdin_is_terminal() && host.console.stderr_is_terminal() && !is_ci
}

pub fn ask_hidden_value(host: &Host, output: &mut Output, key: &str) -> Result<String, Stop> {
    let outcome = host.console.read_hidden_line(&mut || {
        output.write_err(&format!("Value for {key} (hidden): "));
        output.flush();
    });
    output.error_line("");
    match outcome {
        HiddenLineOutcome::Value(value) => Ok(value),
        HiddenLineOutcome::Empty => Err(rejected("No value was entered. Nothing was pushed.")),
        HiddenLineOutcome::MultipleLines => Err(rejected(
            "The value has more than one line. Nothing was pushed. \
             Put it in a .env file and run envilder --push.",
        )),
        HiddenLineOutcome::Cancelled => {
            output.error_line("Cancelled. Nothing was pushed.");
            Err(Stop::Interrupted)
        }
    }
}

fn rejected(message: &str) -> Stop {
    CliError::InvalidArgument(message.to_owned()).into()
}
