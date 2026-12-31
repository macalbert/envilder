use super::options::OptionSpec;
use crate::terminal::style::Palette;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum FreeArguments {
    Rejected,
    /// The first one ends the options: it and everything after it are kept verbatim.
    Verbatim,
}

pub struct CommandDefinition {
    pub name: &'static str,
    pub usage: &'static str,
    pub summary: &'static str,
    pub term: &'static str,
    pub description: fn(Palette) -> String,
    pub arguments: &'static [(&'static str, &'static str)],
    pub free_arguments: FreeArguments,
    pub options: &'static [OptionSpec],
    pub after_help: Option<&'static str>,
    pub parse_error_exit_code: i32,
}

/// The root command is not one more entry: its options are read before those of any subcommand.
pub struct CommandLine {
    pub root: &'static CommandDefinition,
    pub subcommands: Vec<&'static CommandDefinition>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Selected {
    Root,
    /// Its position in the list of subcommands.
    Subcommand(usize),
}

impl CommandLine {
    pub fn definition(&self, command: Selected) -> &'static CommandDefinition {
        match command {
            Selected::Root => self.root,
            Selected::Subcommand(position) => self.subcommands[position],
        }
    }

    pub fn subcommand_named(&self, name: &str) -> Option<Selected> {
        self.subcommands
            .iter()
            .position(|it| it.name == name)
            .map(Selected::Subcommand)
    }
}
