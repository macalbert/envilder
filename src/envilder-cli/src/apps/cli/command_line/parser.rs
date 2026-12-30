use std::collections::HashMap;

use super::commands::{CommandKind, OptionSpec, SUBCOMMANDS, Takes};

#[derive(Debug, Default)]
pub struct Options(HashMap<&'static str, Option<String>>);

impl Options {
    pub fn is_set(&self, long: &str) -> bool {
        self.0.contains_key(long)
    }

    pub fn value(&self, long: &str) -> Option<&str> {
        self.0.get(long)?.as_deref()
    }

    pub fn alias(&mut self, from: &str, to: &'static str) {
        if self.is_set(to) {
            return;
        }
        let Some(value) = self.value(from).map(str::to_owned) else {
            return;
        };
        self.0.insert(to, Some(value));
    }
}

#[derive(Debug)]
pub struct Invocation {
    pub command: CommandKind,
    pub root: Options,
    pub options: Options,
    pub operands: Vec<String>,
}

#[derive(Debug)]
pub enum ParsedCommandLine {
    Run(Invocation),
    Help(CommandKind),
    Version,
}

/// Holds what the user typed only where `parse_error` knows how to redact it.
#[derive(Debug)]
pub enum ParseProblem {
    UnknownOption(String),
    TooManyArguments(usize),
    MissingArgument(&'static str),
}

#[derive(Debug)]
pub struct ParseFailure {
    pub command: CommandKind,
    pub problem: ParseProblem,
}

#[derive(Default)]
struct Pass {
    operands: Vec<String>,
    unknown: Vec<String>,
    options: Options,
}

enum Stop {
    Version,
    Missing(&'static str),
}

pub fn parse(arguments: &[String]) -> Result<ParsedCommandLine, ParseFailure> {
    let root = match parse_options(CommandKind::Root, arguments) {
        Ok(root) => root,
        Err(stop) => return stopped(CommandKind::Root, stop),
    };
    let subcommand = root
        .operands
        .first()
        .and_then(|name| subcommand_named(name));
    let Some(command) = subcommand else {
        return finish(CommandKind::Root, Options::default(), root);
    };

    let mut pass = match parse_options(command, &root.unknown) {
        Ok(pass) => pass,
        Err(stop) => return stopped(command, stop),
    };
    let mut operands = root.operands[1..].to_vec();
    operands.append(&mut pass.operands);
    pass.operands = operands;
    finish(command, root.options, pass)
}

fn stopped(command: CommandKind, stop: Stop) -> Result<ParsedCommandLine, ParseFailure> {
    match stop {
        Stop::Version => Ok(ParsedCommandLine::Version),
        Stop::Missing(flags) => Err(ParseFailure {
            command,
            problem: ParseProblem::MissingArgument(flags),
        }),
    }
}

fn finish(
    command: CommandKind,
    root: Options,
    pass: Pass,
) -> Result<ParsedCommandLine, ParseFailure> {
    let asks_for_help = pass
        .unknown
        .iter()
        .any(|argument| argument == "-h" || argument == "--help");
    if asks_for_help {
        return Ok(ParsedCommandLine::Help(command));
    }
    let fail = |problem| Err(ParseFailure { command, problem });
    if let Some(unknown) = pass.unknown.first() {
        return fail(ParseProblem::UnknownOption(unknown.clone()));
    }
    let accepts_arguments = command == CommandKind::Exec;
    if !accepts_arguments && !pass.operands.is_empty() {
        return fail(ParseProblem::TooManyArguments(pass.operands.len()));
    }

    let (root, options) = match command {
        CommandKind::Root => (pass.options, Options::default()),
        CommandKind::Exec | CommandKind::Validate => (root, pass.options),
    };
    Ok(ParsedCommandLine::Run(Invocation {
        command,
        root,
        options,
        operands: pass.operands,
    }))
}

fn subcommand_named(name: &str) -> Option<CommandKind> {
    SUBCOMMANDS
        .into_iter()
        .find(|kind| kind.spec().name == name)
}

enum Destination {
    Operands,
    Unknown,
}

fn parse_options(command: CommandKind, arguments: &[String]) -> Result<Pass, Stop> {
    let mut pass = Pass::default();
    let mut destination = Destination::Operands;
    let mut remaining = arguments.iter();

    while let Some(argument) = remaining.next() {
        if argument == "--" {
            if matches!(destination, Destination::Unknown) {
                pass.unknown.push(argument.clone());
            }
            push_all(&mut pass, &destination, remaining.cloned());
            break;
        }
        if read_option(command, argument, &mut remaining, &mut pass.options)? {
            continue;
        }

        if starts_unknown_options(command, argument) {
            destination = Destination::Unknown;
        }
        let may_name_a_subcommand =
            command == CommandKind::Root && pass.operands.is_empty() && pass.unknown.is_empty();
        if may_name_a_subcommand && subcommand_named(argument).is_some() {
            pass.operands.push(argument.clone());
            pass.unknown.extend(remaining.cloned());
            break;
        }
        push_all(&mut pass, &destination, [argument.clone()]);
        if command == CommandKind::Exec {
            push_all(&mut pass, &destination, remaining.cloned());
            break;
        }
    }
    Ok(pass)
}

fn push_all(
    pass: &mut Pass,
    destination: &Destination,
    arguments: impl IntoIterator<Item = String>,
) {
    match destination {
        Destination::Operands => pass.operands.extend(arguments),
        Destination::Unknown => pass.unknown.extend(arguments),
    }
}

fn read_option<'a>(
    command: CommandKind,
    argument: &str,
    remaining: &mut impl Iterator<Item = &'a String>,
    options: &mut Options,
) -> Result<bool, Stop> {
    if !looks_like_option(argument) {
        return Ok(false);
    }
    if let Some(option) = find_option(command, argument) {
        let value = match option.takes {
            Takes::Nothing => None,
            Takes::Value | Takes::Name => {
                Some(remaining.next().ok_or(Stop::Missing(option.flags))?.clone())
            }
        };
        store(option, value, options)?;
        return Ok(true);
    }
    if let Some(option) = find_combined_short_option(command, argument) {
        store(option, None, options)?;
        return Ok(true);
    }
    let Some((option, value)) = find_option_with_value(command, argument) else {
        return Ok(false);
    };
    store(option, Some(value.to_owned()), options)?;
    Ok(true)
}

fn store(option: &OptionSpec, value: Option<String>, options: &mut Options) -> Result<(), Stop> {
    if option.long == "--version" {
        return Err(Stop::Version);
    }
    let starts_with_dash = value.as_deref().is_some_and(|it| it.starts_with('-'));
    if option.takes == Takes::Name && starts_with_dash {
        return Err(Stop::Missing(option.flags));
    }
    options.0.insert(option.long, value);
    Ok(())
}

fn looks_like_option(argument: &str) -> bool {
    argument.len() > 1 && argument.starts_with('-')
}

fn find_option(command: CommandKind, argument: &str) -> Option<&'static OptionSpec> {
    command
        .spec()
        .options
        .iter()
        .find(|option| option.long == argument || option.short == Some(argument))
}

fn find_combined_short_option(command: CommandKind, argument: &str) -> Option<&'static OptionSpec> {
    command.spec().options.iter().find(|option| {
        option
            .short
            .is_some_and(|short| argument.len() > short.len() && argument.starts_with(short))
    })
}

fn find_option_with_value(
    command: CommandKind,
    argument: &str,
) -> Option<(&'static OptionSpec, &str)> {
    let (name, value) = argument.split_once('=')?;
    if !name.starts_with("--") {
        return None;
    }
    let option = find_option(command, name)?;
    if option.takes == Takes::Nothing {
        return None;
    }
    Some((option, value))
}

fn starts_unknown_options(command: CommandKind, argument: &str) -> bool {
    let is_leaf = command != CommandKind::Root;
    looks_like_option(argument) && !(is_leaf && is_negative_number(argument))
}

fn is_negative_number(argument: &str) -> bool {
    let Some(number) = argument.strip_prefix('-') else {
        return false;
    };
    let (mantissa, exponent) = match number.split_once(['e', 'E']) {
        Some((mantissa, exponent)) => (mantissa, Some(exponent)),
        None => (number, None),
    };
    let is_digits = |text: &str| !text.is_empty() && text.bytes().all(|it| it.is_ascii_digit());
    let is_mantissa = match mantissa.split_once('.') {
        Some((whole, fraction)) => (whole.is_empty() || is_digits(whole)) && is_digits(fraction),
        None => is_digits(mantissa),
    };
    let is_exponent =
        exponent.is_none_or(|it| is_digits(it.strip_prefix(['+', '-']).unwrap_or(it)));
    is_mantissa && is_exponent
}
