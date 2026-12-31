use crate::commands::shared::provider_options::{MAP, PROFILE, PROVIDER, VAULT_URL};
use crate::parser::command_line::{CommandDefinition, FreeArguments};
use crate::parser::options::{OptionSpec, Takes};

const DESCRIPTION: &str = "Check that the map file is valid JSON, matches the map file schema, and resolves to a coherent provider configuration (flags take precedence over $config), then check that every secret it declares exists in the provider with the current credentials. Every problem is reported with the key that causes it. Secret values are never printed.

With --envfile the keys of a local env file are compared with the variables the map file declares, and each declared value is compared with its remote value; only \"matches\" or \"differs\" is printed.

With --offline nothing but local files is read: no provider is called and no credentials are needed. With --envfile, only the keys are compared.

With --format json one JSON document is printed to stdout and everything else goes to stderr.";

pub static DEFINITION: CommandDefinition = CommandDefinition {
    name: "validate",
    usage: "[options]",
    summary: "Check the map file before pulling, pushing or running a command",
    term: "validate [options]",
    description: |_| DESCRIPTION.to_owned(),
    arguments: &[],
    free_arguments: FreeArguments::Rejected,
    options: &[
        OptionSpec::listed(
            "--offline",
            "--offline",
            Takes::Nothing,
            "Validate the map file locally without calling the provider",
        ),
        OptionSpec::listed(
            "--envfile <path>",
            "--envfile",
            Takes::Name,
            "Compare the keys and the values of this env file with the map file",
        ),
        OptionSpec::listed(
            "--format <format>",
            "--format",
            Takes::Value,
            "Output format: text or json (default: text)",
        ),
        MAP,
        PROFILE,
        PROVIDER,
        VAULT_URL,
    ],
    after_help: Some(
        "
Examples:
  envilder validate
  envilder validate --map=config/envilder.json --profile=dev
  envilder validate --provider=azure --vault-url=https://my-vault.vault.azure.net
  envilder validate --offline
  envilder validate --envfile=.env
  envilder validate --offline --envfile=.env
  envilder validate --format=json

Exit codes:
  0  the map file is valid, every declared secret exists and, with
     --envfile, every declared variable is in the env file once (without
     --offline, with the remote value)
  1  the map file or the options are not valid, a secret is missing or
     cannot be checked, the credentials are missing or expired, or the env
     file is missing, lacks a declared variable, repeats a key or holds a
     value that differs
Variables only in the env file are warnings and do not change the exit code.
--format=json does not change the exit codes.

See docs/validate-command.md.",
    ),
    parse_error_exit_code: 1,
};
