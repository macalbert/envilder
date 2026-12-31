use super::banner::banner;
use crate::commands::shared::provider_options::{PROFILE, PROVIDER, VAULT_URL};
use crate::parser::command_line::{CommandDefinition, FreeArguments};
use crate::parser::options::{Listing, OptionSpec, Takes};

pub static DEFINITION: CommandDefinition = CommandDefinition {
    name: "envilder",
    usage: "[options] [command]",
    summary: "",
    term: "",
    description: banner,
    arguments: &[],
    free_arguments: FreeArguments::Rejected,
    options: &[
        OptionSpec {
            flags: "-V, --version",
            long: "--version",
            short: Some("-V"),
            takes: Takes::Nothing,
            listing: Listing::Listed,
            description: "output the version number",
        },
        OptionSpec::listed(
            "--map <path>",
            "--map",
            Takes::Name,
            "Path to the JSON file with environment variable mapping (default: envilder.json); a single-secret push creates or updates it",
        ),
        OptionSpec::listed(
            "--envfile <path>",
            "--envfile",
            Takes::Name,
            "Path to the .env file to be generated or imported (default: .env)",
        ),
        PROFILE,
        PROVIDER,
        VAULT_URL,
        OptionSpec::listed(
            "--push",
            "--push",
            Takes::Nothing,
            "Push a map-file-backed .env file to the cloud provider",
        ),
        OptionSpec::listed(
            "--key <name>",
            "--key",
            Takes::Name,
            "Environment variable name; with --value and --secret-path, performs a single-secret push (no --push required)",
        ),
        OptionSpec::listed(
            "--value <value>",
            "--value",
            Takes::Value,
            "Secret value; with --key and --secret-path, performs a single-secret push (no --push required). When it is left out, an interactive terminal asks for it without showing it",
        ),
        OptionSpec::listed(
            "--secret-path <path>",
            "--secret-path",
            Takes::Name,
            "Cloud secret path; with --key and --value, performs a single-secret push (no --push required)",
        ),
        OptionSpec::listed(
            "--ssm-path <path>",
            "--ssm-path",
            Takes::Name,
            "[DEPRECATED: use --secret-path] Alias for --secret-path",
        ),
        OptionSpec::listed(
            "--no-map-update",
            "--no-map-update",
            Takes::Nothing,
            "Single-secret push only: do not read, create or update the map file (by default the mapping is recorded in envilder.json or --map)",
        ),
    ],
    after_help: None,
    parse_error_exit_code: 1,
};
