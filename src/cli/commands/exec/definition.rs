use envilder_core::domain::exec_exit_code;

use crate::commands::shared::provider_options::{MAP, PROFILE, PROVIDER, VAULT_URL};
use crate::parser::command_line::{CommandDefinition, FreeArguments};
use crate::parser::options::{OptionSpec, Takes};

pub const ENVILDER_FAILURE: i32 = exec_exit_code::ENVILDER_FAILURE as i32;

const DESCRIPTION: &str = "Resolve every secret declared in the map file and run <command> with \
those values in its environment, without writing anything to disk.

Envilder options come first. The command starts at the first argument that is not an Envilder option (or right after \"--\"), and everything from there on is passed to the command verbatim.";

pub static DEFINITION: CommandDefinition = CommandDefinition {
    name: "exec",
    usage: "[options] [--] <command> [args...]",
    summary: "Run a command with the resolved secrets in its environment",
    term: "exec [options] [command] [args...]",
    description: |_| DESCRIPTION.to_owned(),
    arguments: &[
        ("command", "Command to run"),
        ("args", "Arguments passed to the command verbatim"),
    ],
    free_arguments: FreeArguments::Verbatim,
    options: &[
        MAP,
        PROFILE,
        PROVIDER,
        VAULT_URL,
        OptionSpec::hidden("--envfile <path>", "--envfile", Takes::Name),
        OptionSpec::hidden("--push", "--push", Takes::Nothing),
        OptionSpec::hidden("--key <name>", "--key", Takes::Name),
        OptionSpec::hidden("--value <value>", "--value", Takes::Value),
        OptionSpec::hidden("--secret-path <path>", "--secret-path", Takes::Name),
        OptionSpec::hidden("--ssm-path <path>", "--ssm-path", Takes::Name),
    ],
    after_help: Some(
        "
Examples:
  envilder exec -- npm run dev
  envilder exec --map=config/envilder.json node server.js
  envilder exec --provider=azure --vault-url=https://my-vault.vault.azure.net -- dotnet run
  envilder exec -- -command-starting-with-dash

Exit codes:
  n      the command's own exit code
  128+n  the command was killed by signal n
  125    Envilder failed before starting the command (bad options, missing
         command, unresolved secrets, credentials)
  126    the command exists but cannot be executed
  127    the command was not found

Exec mode is fail-closed: the command never starts when a secret is missing,
empty or unreadable. Mapped values override inherited variables. No shell is
involved; use \"envilder exec -- sh -c '...'\" for shell features.
The command and everything it starts can read the secrets: exec mode is not
a sandbox. See docs/exec-command.md.",
    ),
    parse_error_exit_code: ENVILDER_FAILURE,
};
