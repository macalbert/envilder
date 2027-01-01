use envilder_core::domain::exec_exit_code;

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum CommandKind {
    Root,
    Exec,
    Validate,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Takes {
    Nothing,
    Value,
    /// A value starting with `-` is almost always the next option, swallowed and later echoed.
    Name,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
pub enum Listing {
    Listed,
    Hidden,
}

#[derive(Debug)]
pub struct OptionSpec {
    pub flags: &'static str,
    pub long: &'static str,
    pub short: Option<&'static str>,
    pub takes: Takes,
    pub listing: Listing,
    pub description: &'static str,
}

pub const ENVILDER_FAILURE: u8 = exec_exit_code::ENVILDER_FAILURE as u8;

#[derive(Debug)]
pub struct CommandSpec {
    pub kind: CommandKind,
    pub name: &'static str,
    pub usage: &'static str,
    pub summary: &'static str,
    pub term: &'static str,
    pub description: &'static str,
    pub arguments: &'static [(&'static str, &'static str)],
    pub options: &'static [OptionSpec],
    pub after_help: Option<&'static str>,
}

impl CommandKind {
    pub fn spec(self) -> &'static CommandSpec {
        match self {
            Self::Root => &ROOT,
            Self::Exec => &EXEC,
            Self::Validate => &VALIDATE,
        }
    }

    pub fn parse_error_exit_code(self) -> u8 {
        match self {
            Self::Exec => ENVILDER_FAILURE,
            Self::Root | Self::Validate => 1,
        }
    }
}

pub const SUBCOMMANDS: [CommandKind; 2] = [CommandKind::Exec, CommandKind::Validate];

const fn listed(
    flags: &'static str,
    long: &'static str,
    takes: Takes,
    description: &'static str,
) -> OptionSpec {
    OptionSpec {
        flags,
        long,
        short: None,
        takes,
        listing: Listing::Listed,
        description,
    }
}

const fn hidden(flags: &'static str, long: &'static str, takes: Takes) -> OptionSpec {
    OptionSpec {
        flags,
        long,
        short: None,
        takes,
        listing: Listing::Hidden,
        description: "",
    }
}

const PROFILE: OptionSpec = listed(
    "--profile <name>",
    "--profile",
    Takes::Name,
    "AWS CLI profile to use (optional)",
);
const PROVIDER: OptionSpec = listed(
    "--provider <name>",
    "--provider",
    Takes::Name,
    "Cloud provider to use: aws or azure (default: aws)",
);
const VAULT_URL: OptionSpec = listed(
    "--vault-url <url>",
    "--vault-url",
    Takes::Name,
    "Azure Key Vault URL (overrides $config.vaultUrl in map file)",
);
const MAP: OptionSpec = listed(
    "--map <path>",
    "--map",
    Takes::Name,
    "Path to the JSON file with environment variable mapping (default: envilder.json)",
);

static ROOT: CommandSpec = CommandSpec {
    kind: CommandKind::Root,
    name: "envilder",
    usage: "[options] [command]",
    summary: "",
    term: "",
    description: "",
    arguments: &[],
    options: &[
        OptionSpec {
            flags: "-V, --version",
            long: "--version",
            short: Some("-V"),
            takes: Takes::Nothing,
            listing: Listing::Listed,
            description: "output the version number",
        },
        listed(
            "--map <path>",
            "--map",
            Takes::Name,
            "Path to the JSON file with environment variable mapping (default: envilder.json); a single-secret push creates or updates it",
        ),
        listed(
            "--envfile <path>",
            "--envfile",
            Takes::Name,
            "Path to the .env file to be generated or imported (default: .env)",
        ),
        PROFILE,
        PROVIDER,
        VAULT_URL,
        listed(
            "--push",
            "--push",
            Takes::Nothing,
            "Push a map-file-backed .env file to the cloud provider",
        ),
        listed(
            "--key <name>",
            "--key",
            Takes::Name,
            "Environment variable name; with --value and --secret-path, performs a single-secret push (no --push required)",
        ),
        listed(
            "--value <value>",
            "--value",
            Takes::Value,
            "Secret value; with --key and --secret-path, performs a single-secret push (no --push required). When it is left out, an interactive terminal asks for it without showing it",
        ),
        listed(
            "--secret-path <path>",
            "--secret-path",
            Takes::Name,
            "Cloud secret path; with --key and --value, performs a single-secret push (no --push required)",
        ),
        listed(
            "--ssm-path <path>",
            "--ssm-path",
            Takes::Name,
            "[DEPRECATED: use --secret-path] Alias for --secret-path",
        ),
        listed(
            "--no-map-update",
            "--no-map-update",
            Takes::Nothing,
            "Single-secret push only: do not read, create or update the map file (by default the mapping is recorded in envilder.json or --map)",
        ),
    ],
    after_help: None,
};

static EXEC: CommandSpec = CommandSpec {
    kind: CommandKind::Exec,
    name: "exec",
    usage: "[options] [--] <command> [args...]",
    summary: "Run a command with the resolved secrets in its environment",
    term: "exec [options] [command] [args...]",
    description: "Resolve every secret declared in the map file and run <command> with \
those values in its environment, without writing anything to disk.

Envilder options come first. The command starts at the first argument that is not an Envilder option (or right after \"--\"), and everything from there on is passed to the command verbatim.",
    arguments: &[
        ("command", "Command to run"),
        ("args", "Arguments passed to the command verbatim"),
    ],
    options: &[
        MAP,
        PROFILE,
        PROVIDER,
        VAULT_URL,
        hidden("--envfile <path>", "--envfile", Takes::Name),
        hidden("--push", "--push", Takes::Nothing),
        hidden("--key <name>", "--key", Takes::Name),
        hidden("--value <value>", "--value", Takes::Value),
        hidden("--secret-path <path>", "--secret-path", Takes::Name),
        hidden("--ssm-path <path>", "--ssm-path", Takes::Name),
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
};

static VALIDATE: CommandSpec = CommandSpec {
    kind: CommandKind::Validate,
    name: "validate",
    usage: "[options]",
    summary: "Check the map file before pulling, pushing or running a command",
    term: "validate [options]",
    description: "Check that the map file is valid JSON, matches the map file schema, and resolves to a coherent provider configuration (flags take precedence over $config), then check that every secret it declares exists in the provider with the current credentials. Every problem is reported with the key that causes it. Secret values are never printed.

With --envfile the keys of a local env file are compared with the variables the map file declares, and each declared value is compared with its remote value; only \"matches\" or \"differs\" is printed.

With --offline nothing but local files is read: no provider is called and no credentials are needed. With --envfile, only the keys are compared.

With --format json one JSON document is printed to stdout and everything else goes to stderr.",
    arguments: &[],
    options: &[
        listed(
            "--offline",
            "--offline",
            Takes::Nothing,
            "Validate the map file locally without calling the provider",
        ),
        listed(
            "--envfile <path>",
            "--envfile",
            Takes::Name,
            "Compare the keys and the values of this env file with the map file",
        ),
        listed(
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
};
