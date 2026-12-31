#![allow(non_snake_case)]

use envilder_cli::parser::command_line::{CommandDefinition, CommandLine, FreeArguments, Selected};
use envilder_cli::parser::options::{OptionSpec, Takes};
use envilder_cli::parser::parse::{Invocation, ParseProblem, ParsedCommandLine, parse};

const NAME: OptionSpec = OptionSpec::listed("--name <name>", "--name", Takes::Name, "");

static ROOT: CommandDefinition = definition("tool", FreeArguments::Rejected);
static STRICT: CommandDefinition = definition("strict", FreeArguments::Rejected);
static WRAPPER: CommandDefinition = definition("wrapper", FreeArguments::Verbatim);

const fn definition(name: &'static str, free_arguments: FreeArguments) -> CommandDefinition {
    CommandDefinition {
        name,
        usage: "",
        summary: "",
        term: "",
        description: |_| String::new(),
        arguments: &[],
        free_arguments,
        options: &[NAME],
        after_help: None,
        parse_error_exit_code: 1,
    }
}

fn line() -> CommandLine {
    CommandLine {
        root: &ROOT,
        subcommands: vec![&STRICT, &WRAPPER],
    }
}

fn arguments(given: &[&str]) -> Vec<String> {
    given.iter().map(|it| (*it).to_owned()).collect()
}

#[test]
fn Should_KeepTheRestVerbatim_When_TheCommandTakesFreeArguments() {
    // Arrange
    let given = arguments(&["wrapper", "--name=a", "run", "--name=b", "--other"]);

    // Act
    let actual = parse(&line(), &given);

    // Assert
    let Ok(ParsedCommandLine::Run(Invocation {
        command,
        options,
        operands,
        ..
    })) = actual
    else {
        panic!("expected an invocation, got {actual:?}");
    };
    assert_eq!(command, Selected::Subcommand(1));
    assert_eq!(options.value("--name"), Some("a"));
    assert_eq!(operands, ["run", "--name=b", "--other"]);
}

#[test]
fn Should_RejectTheArguments_When_TheCommandTakesNone() {
    // Arrange
    let given = arguments(&["strict", "run"]);

    // Act
    let actual = parse(&line(), &given);

    // Assert
    let failure = actual.expect_err("strict takes no arguments");
    assert_eq!(failure.command, Selected::Subcommand(0));
    assert!(matches!(failure.problem, ParseProblem::TooManyArguments(1)));
}

#[test]
fn Should_ReadTheRootOptionsApart_When_TheyComeBeforeTheSubcommand() {
    // Arrange
    let given = arguments(&["--name=root", "wrapper", "--name=own", "run"]);

    // Act
    let actual = parse(&line(), &given);

    // Assert
    let Ok(ParsedCommandLine::Run(invocation)) = actual else {
        panic!("expected an invocation, got {actual:?}");
    };
    assert_eq!(invocation.root.value("--name"), Some("root"));
    assert_eq!(invocation.options.value("--name"), Some("own"));
}
