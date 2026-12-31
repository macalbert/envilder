use crate::commands::{command, command_line};
use crate::host::Host;
use crate::parser::color_flags::requested_color;
use crate::parser::help::render_help;
use crate::parser::parse::{ParsedCommandLine, parse};
use crate::parser::parse_error::render_parse_failure;
use crate::terminal::output::{Output, Streams};
use crate::terminal::style::{ColorSupport, Palette, strip_color_codes};

pub const VERSION: &str = env!("ENVILDER_VERSION");

pub fn run(host: &Host, streams: Streams) -> i32 {
    let requested = requested_color(host.arguments);
    let colors = ColorSupport::detect(requested, host.terminal, host.environment);
    let mut output = Output::new(streams, Palette::when(colors.messages));
    let line = command_line();
    match parse(&line, host.arguments) {
        Ok(ParsedCommandLine::Version) => {
            output.line(VERSION);
            0
        }
        Ok(ParsedCommandLine::Help(selected)) => {
            let width = host
                .terminal
                .stdout_is_tty
                .then_some(host.terminal.stdout_columns)
                .flatten();
            let help = render_help(&line, selected, width, output.palette);
            output.write_out(&colored_as_help(help, colors));
            0
        }
        Ok(ParsedCommandLine::Run(invocation)) => {
            (command(invocation.command).run)(host, &mut output, invocation)
        }
        Err(failure) => {
            output.write_err(&render_parse_failure(&line, &failure));
            line.definition(failure.command).parse_error_exit_code
        }
    }
}

/// Colors are removed after the layout, as Commander does: they change where spaces are dropped.
fn colored_as_help(help: String, colors: ColorSupport) -> String {
    if colors.help {
        return help;
    }
    strip_color_codes(&help)
}
