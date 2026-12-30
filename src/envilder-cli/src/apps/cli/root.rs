use super::command_line::parser::Invocation;
use super::error_presenter::present_error;
use super::not_available::Unavailable;
use super::output::Output;
use crate::domain::cli_error::CliError;

pub fn run(output: &mut Output, mut invocation: Invocation) -> u8 {
    if invocation.root.is_set("--ssm-path") {
        warn_about_deprecated_ssm_path(output);
        invocation.root.alias("--ssm-path", "--secret-path");
    }
    let single_secret = ["--key", "--value", "--secret-path"].map(|it| invocation.root.value(it));
    let is_started = single_secret.iter().any(Option::is_some);
    let is_complete = single_secret
        .iter()
        .all(|it| it.is_some_and(|value| !value.is_empty()));
    if is_started && !is_complete {
        return present_error(
            output,
            &CliError::InvalidArgument(
                "Single-secret push requires non-empty --key, --value, and --secret-path."
                    .to_owned(),
            ),
        );
    }
    Unavailable::PullAndPush.report(output)
}

fn warn_about_deprecated_ssm_path(output: &mut Output) {
    let warning = output.palette.yellow(
        "\u{26a0}\u{fe0f}  --ssm-path is deprecated and will be removed in a future release. Use --secret-path instead.",
    );
    output.error_line(&warning);
}
