pub mod exec;
pub mod root;
pub mod shared;
pub mod validate;

use crate::host::Host;
use crate::parser::command_line::{CommandDefinition, CommandLine, Selected};
use crate::parser::parse::Invocation;
use crate::terminal::output::Output;

pub struct Command {
    pub definition: &'static CommandDefinition,
    pub run: fn(&Host, &mut Output, Invocation) -> i32,
}

static ROOT: Command = Command {
    definition: &root::definition::DEFINITION,
    run: root::run::run,
};

static SUBCOMMANDS: [Command; 2] = [
    Command {
        definition: &exec::definition::DEFINITION,
        run: exec::run::run,
    },
    Command {
        definition: &validate::definition::DEFINITION,
        run: validate::run::run,
    },
];

pub fn command_line() -> CommandLine {
    CommandLine {
        root: ROOT.definition,
        subcommands: SUBCOMMANDS.iter().map(|it| it.definition).collect(),
    }
}

pub fn command(selected: Selected) -> &'static Command {
    match selected {
        Selected::Root => &ROOT,
        Selected::Subcommand(position) => &SUBCOMMANDS[position],
    }
}
