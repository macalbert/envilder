use envilder_core::domain::envilder_error::EnvilderError;

use crate::commands::shared::stop::Stop;
use crate::host::Host;
use crate::terminal::hidden_line::HiddenLineOutcome;
use crate::terminal::output::Output;

pub struct RequestedSecret<'a> {
    pub key: &'a str,
    pub secret_path: &'a str,
    pub map_file: Option<&'a str>,
}

/// Some CI runners attach a terminal that nobody answers.
pub fn can_ask_for_value(host: &Host) -> bool {
    let is_ci = (host.environment)("CI").is_some_and(|it| !it.is_empty());
    host.console.stdin_is_terminal() && host.console.stderr_is_terminal() && !is_ci
}

pub fn ask_hidden_value(
    host: &Host,
    output: &mut Output,
    secret: &RequestedSecret,
) -> Result<String, Stop> {
    let outcome = host.console.read_hidden_line(&mut || {
        output.write_err(&format!("Value for {} (hidden): ", secret.key));
        output.flush();
    });
    output.error_line("");
    match outcome {
        HiddenLineOutcome::Value(value) => Ok(value),
        HiddenLineOutcome::Empty => Err(rejected("No value was entered. Nothing was pushed.")),
        HiddenLineOutcome::MultipleLines => Err(rejected(&multiple_lines_message(secret))),
        HiddenLineOutcome::Cancelled => {
            output.error_line("Cancelled. Nothing was pushed.");
            Err(Stop::Interrupted)
        }
    }
}

fn multiple_lines_message(secret: &RequestedSecret) -> String {
    let RequestedSecret {
        key,
        secret_path,
        map_file,
    } = secret;
    let map_file = map_file.unwrap_or("your map file");
    format!(
        "The value has more than one line. Nothing was pushed. To push it:\n\
         \x20 1. Make sure {map_file} has the entry \"{key}\": \"{secret_path}\".\n\
         \x20 2. Add {key} to your .env file, with the value in double quotes.\n\
         \x20 3. Run envilder --push with the same options, without --key and --secret-path."
    )
}

fn rejected(message: &str) -> Stop {
    EnvilderError::InvalidArgument(message.to_owned()).into()
}
