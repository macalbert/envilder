use super::output::Output;
use crate::domain::cli_error::CliError;

pub const FAILURE: u8 = 1;

pub fn present_error(output: &mut Output, error: &CliError) -> u8 {
    let palette = output.palette;
    let title =
        palette.bold(&palette.red("\u{1F4A5} GAME OVER \u{2014} you fell down the wrong pipe!"));
    let message = palette.dim(error.message());
    output.error_line(&format!("\n{title}\n\n  {message}\n"));
    FAILURE
}
