use super::command_line::commands::CommandKind;
use super::command_line::help::render_help;
use super::command_line::parse_error::render_parse_failure;
use super::command_line::parser::{Invocation, ParsedCommandLine, parse};
use super::output::Output;
use super::style::strip_color_codes;
use super::style::{ColorSupport, Environment, Palette, Terminal};
use super::{exec, root, validate};
use crate::domain::ports::file_store::FileStore;
use crate::domain::ports::secret_provider::SecretProviderFactory;

pub use super::output::Streams;

pub const VERSION: &str = env!("ENVILDER_VERSION");

pub struct Host<'a> {
    pub arguments: &'a [String],
    pub terminal: Terminal,
    pub environment: Environment<'a>,
    pub files: &'a dyn FileStore,
    pub providers: &'a dyn SecretProviderFactory,
}

pub fn run(host: &Host, streams: Streams) -> u8 {
    let colors = ColorSupport::detect(host.arguments, host.terminal, host.environment);
    let mut output = Output::new(streams, Palette::when(colors.messages));
    match parse(host.arguments) {
        Ok(ParsedCommandLine::Version) => {
            output.line(VERSION);
            0
        }
        Ok(ParsedCommandLine::Help(command)) => {
            let width = host
                .terminal
                .stdout_is_tty
                .then_some(host.terminal.stdout_columns)
                .flatten();
            let help = render_help(command, width, output.palette);
            output.write_out(&colored_as_help(help, colors));
            0
        }
        Ok(ParsedCommandLine::Run(invocation)) => dispatch(host, &mut output, invocation),
        Err(failure) => {
            output.write_err(&render_parse_failure(&failure));
            failure.command.parse_error_exit_code()
        }
    }
}

/// Help is laid out with the message colors before they are removed, as
/// Commander does: the codes change where trailing spaces are dropped.
fn colored_as_help(help: String, colors: ColorSupport) -> String {
    if colors.help {
        return help;
    }
    strip_color_codes(&help)
}

fn dispatch(host: &Host, output: &mut Output, invocation: Invocation) -> u8 {
    match invocation.command {
        CommandKind::Root => root::run(host, output, invocation),
        CommandKind::Exec => exec::run(output, &invocation),
        CommandKind::Validate => validate::run(host, output, &invocation),
    }
}
