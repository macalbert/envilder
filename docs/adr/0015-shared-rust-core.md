# ADR-0015: One Shared Core in Rust

## Status

Accepted. Supersedes in part [ADR-0003](./0003-sdk-architecture-pattern.md):
its "Duplicated logic across SDKs" trade-off ends with phase 3 below. The
layers, the public API and the provider contract of ADR-0003 stay. Extends
[ADR-0002](./0002-test-tooling-per-stack.md) and
[ADR-0004](./0004-code-quality-tooling.md) with the Rust tooling.

## Context

The same rules (reading and validating the map file, precedence of options over
`$config`, missing secrets, error messages) are written once per runtime: in
the TypeScript core behind the CLI and the GitHub Action, and again in the
.NET, Python and Node.js SDKs. Changing one rule means changing it four times,
and each copy can drift.

The CLI also needs Node.js on the machine, which is a barrier in projects that
do not use it.

A shared core has to run inside Node.js, Python and .NET processes, and later
on its own as a CLI, without asking users to install another runtime.

## Decision

Write the rules once, in a Rust crate (`src/core`), and call it from
every component. There is only ever one CLI: `envilder`.

### 1. Phases

| Phase | Change | What users see |
| ----- | ------ | -------------- |
| 1. Core | The rules of the TypeScript core move to Rust, one use case at a time | The same npm package and GitHub Action |
| 2. Native CLI | The Rust CLI replaces the Node.js one | The same commands, without Node.js |
| 3. SDKs | Python, Node.js and .NET drop their own rules and call the core | The same public APIs |

The native CLI comes before the SDKs: the SDKs then call a core that is already
finished, and the CLI is the part most users run.

The Node.js CLI stays the only published one until the native CLI passes the
same tests; then it is deleted.

A change that moves a rule deletes the copy it replaces. In the core so far:

- the map file check, used by `envilder validate` and by the GitHub Action
  before calling a provider;
- the environment variable name rule, used wherever a name is accepted;
- the provider choice (default, supported providers and required fields), used
  to create the provider;
- reading the map file (which keys are variables, the name check and
  `$config`), used by every command that loads one;
- the map file update of a single-secret push (the target it declares and the
  new content of the file);
- reading a `.env` file (the grammar of dotenv, plus `/` in keys);
- writing a `.env` file (which bytes change, how a value is quoted and the
  checks that stop a write that would lose or alter another one);
- comparing a `.env` file with a map file (the keys, the value checks and the
  summaries of what fails);
- the remote check of each declared secret: how each status reads and the
  summary of what fails;
- which secrets count as missing or empty and what is said about them, and why
  a resolved value cannot become an environment variable;
- the environment of a command run with secrets (the map file wins, names are
  case-insensitive on Windows and two names that only differ in case are
  refused) and the exit code that stands for how it ended;
- the plan of a push: one entry per secret path, the variables with no value
  and the refusal of two values for one path;
- what is written for GitHub Actions: the command that masks a value and the
  log line the runner cannot read as a command;
- the document `envilder validate --format json` prints, including whether it
  is valid.

In TypeScript stay the orchestration (which call comes first, what is written
where), the calls to the outside, the classification of provider errors and
the presentation in the terminal, such as colors.

A few rules are still written twice, because the TypeScript side needs them in
places where crossing into the core would only add coupling:

- masking a secret path or value for a message (`EnvironmentVariable` and
  `domain/secret_mask.rs`), which the AWS and Azure adapters and several
  handlers call;
- the exit codes of exec mode, 125, 126 and 127 (`ExecExitCode.ts` and
  `domain/exec_exit_code.rs`), constants the entry points use;
- telling a secret that does not exist from an empty one (`SecretResolver.ts`
  and `UnresolvedReason::of`).

### 2. What Stays in Each Language

**Layers in the core, commands in the CLI, no DDD layers in the CLI.** What
would still be needed without a terminal belongs in `src/core`: the rules, the
use cases (pull, push, push one secret, exec, validate, provider choice), their
ports, and the adapters for AWS, Azure, files and processes. What is about
options, colors or asking the user belongs in `src/cli`, which depends on the
core and never the reverse.

The core is compiled twice. The native build has everything. The WebAssembly
build leaves out the native adapters and their dependencies
(`cfg(not(target_arch = "wasm32"))`, in `Cargo.toml` and in
`infrastructure/mod.rs`): it receives text and options, returns results, does no
I/O, reads no environment and holds no state. Calls to AWS and Azure made by the
SDKs stay in each language.

The native `exec` supervises the command as Node.js does, on every platform.
Replacing its own process with `execvp` is rejected: it exists only on Unix,
and signals, exit codes and messages would differ between platforms.

### 3. WebAssembly for Node.js

Node.js loads the core as WebAssembly behind ports (`IMapFileValidator`,
`IEnvironmentVariableNameValidator`, `IMapFileParser`, `IMapFileUpdater`,
`IEnvFileParser`, `IEnvFileUpdater`, `IEnvFileComparer`,
`IChildProcessRules`, `ISecretResolutionRules` and `ISecretPushPlanner`), so
the domain and application layers do not know about Rust. The provider choice,
the statuses of the remote check, the validation report and the GitHub Actions
output need no port: only the apps and other adapters use them. One file runs on every platform, with no native binaries
per operating system and no install script.

- The module exports `allocate`, `release` and one function per operation
  (`validate_map_file`, `validate_environment_variable_name`,
  `select_provider`, `read_map_file_config`, `read_map_file_mappings`,
  `resolve_map_file_target`, `decide_map_file_update`, `parse_env_file`,
  `update_env_file`, `compare_env_file_keys`, `check_env_file_values`,
  `summarize_env_file_failures`, `summarize_value_failures`,
  `describe_secret_existence`, `find_overridden_variables`,
  `find_case_collisions`, `find_unsettable_value`, `resolve_child_exit_code`,
  `describe_unresolved_secret`, `plan_secret_push`, `format_mask_command`,
  `format_log_line` and `build_validation_report`), and exchanges
  JSON as UTF-8. It imports nothing, so it cannot reach files, the network or the
  environment.
- A TypeScript entity cannot call the core, so it asks for a value the core has
  already checked: `EnvironmentVariable` takes an `EnvironmentVariableName`,
  which only its `parse` method creates.
- The module is embedded as base64 in a generated TypeScript file that is
  committed, like the GitHub Action bundle. The npm package and the
  single-file Action bundle need no extra asset, and contributors who do not
  touch the rules need no Rust. CI rebuilds it and fails when it is stale.

How Python and .NET load the core is decided in phase 3.

### 4. Same Architecture and Conventions

The core follows the layers of the TypeScript code
(`domain` / `application` / `infrastructure`). The CLI is presentation only and
is organized by command:

| In `src/cli` | What it holds |
| ------------ | ------------- |
| `main.rs`, `host.rs`, `run.rs` | The adapters the program runs with, and the path from the arguments to one command |
| `commands/mod.rs` | The list of commands |
| `commands/<command>/` | `definition.rs` (options, help, exit code of a wrong command line), `run.rs` (calls the use case) and `output.rs`, or an `output/` folder (what it prints) |
| `commands/shared/` | Only what two or more commands use. No command imports another |
| `parser/` | Options, help and parse errors of any list of commands. It knows no command by name |
| `terminal/` | Colors, streams, alignment, errors and questions. It knows no command and no option |

Adding a command touches its own folder and `commands/mod.rs`, plus a use case
in the core only when the product cannot do it yet. `envilder` without a
subcommand is the root command. It is not one more entry of the list, because
its options are read before those of any subcommand.

The tests of both crates follow `common-testing-conventions` in mirrored folders
(`tests/core`, `tests/cli`). While both command lines exist,
`e2e/native-cli` also runs the same arguments through each of them and
compares output, streams and exit code.

The modules and `lib.rs` sit next to `Cargo.toml`, without the `src` folder Cargo
expects ([ADR-0016](./0016-repository-layout.md)), so every target declares its
`path`.

| Category | Tool |
| -------- | ---- |
| Test framework and assertions | `cargo test`, `assert_eq!` |
| Format | `rustfmt` |
| Lint | `clippy`, warnings are errors |
| Dependencies | `serde`, `serde_json`, `url`, `ryu-js` in every build of the core; the AWS and Azure SDKs only in its native build, with `rustix` (Unix) and `win32job` (Windows) to stop the child of `exec`; `terminal_size` and `url` in the CLI, with `rustix` (Unix) and `crossterm_winapi` (Windows) to read a hidden value and `enable-ansi-support` for colors on Windows |

A push rewrites the map file, and the result must be the one JavaScript writes:
integer-like keys first, numbers printed as doubles and half a surrogate pair
kept as an escape. `serde_json` cannot do the last two, so the core has its own
reader and writer (`domain/json_document.rs`), with `ryu-js` to print numbers.
The env file parser and the value comparison use them too, so a value that
holds half a surrogate pair is not altered on the way.

The env file parser is written by hand: dotenv defines the grammar with a
regular expression that needs backtracking and a backreference, which the
`regex` crate does not offer. Writing needs the same grammar over the text as it
is on disk, with the position of everything around each value
(`domain/env_file_span.rs`).

`unsafe` is denied in the whole crate except the file that exports the
WebAssembly functions.

The toolchain runs in the official Rust image, pinned by digest
(`scripts/rust-docker.mjs`): Docker is the only requirement, and everyone builds with
the same compiler, natively on x64 and arm64. Cargo names symbols after the
machine that compiles
([rust-lang/cargo#8140](https://github.com/rust-lang/cargo/issues/8140)), which
changes the bytes of the module, so `portable-rustc.sh` replaces that name with
the package and its version. CI rebuilds the module on both architectures.

The image only builds for Linux, so CI also tests both crates and builds the CLI
on Windows with the toolchain of the runner, at the same version.

### 5. Azure Sign-in in the Native CLI

The Rust Azure SDK has no `DefaultAzureCredential`, so the CLI builds the chain
of `@azure/identity` in the same order, with the same `AZURE_TOKEN_CREDENTIALS`
values: environment (client secret or certificate), workload identity, managed
identity, Azure CLI, Azure PowerShell and Azure Developer CLI.

It does not support these, which the Node.js CLI does:

- a certificate with an encrypted key, or `AZURE_CLIENT_CERTIFICATE_PASSWORD`
- sign-in with `AZURE_USERNAME` and `AZURE_PASSWORD`
- `AZURE_ADDITIONALLY_ALLOWED_TENANTS`
- managed identity of Azure Arc, Cloud Shell, Service Fabric and Azure Machine
  Learning, or token exchange through `ManagedIdentityCredential` alone

On a machine without CA certificates, as a slim container, both providers trust
the roots bundled in the binary.

### 6. Packaging the Native CLI

`native-cli-packaging.yml` builds the CLI for six platforms, each on a runner of
its own architecture, runs the parity suite and an install of the assembled
packages there, and keeps the binaries and npm tarballs as artifacts. It
publishes nothing.

| Platform | Rust target | Built on |
| -------- | ----------- | -------- |
| `linux-x64`, `linux-arm64` | `*-unknown-linux-musl`, static | the pinned `rust:alpine` image |
| `darwin-x64`, `darwin-arm64` | `*-apple-darwin` | `macos-15-intel`, `macos-15` |
| `win32-x64`, `win32-arm64` | `*-pc-windows-msvc`, static C runtime | `windows-2025`, `windows-11-arm` |

- **Static musl on Linux**: one binary runs on Alpine and on glibc
  distributions of any age, so the packages declare no `libc`. A glibc build
  would need a second package per architecture and a minimum glibc version.
- **TLS**: the default stacks of the AWS SDK (rustls with `aws-lc-rs`) and of
  `azure_core` (rustls through `reqwest`) need a C compiler for the target and
  nothing else. Native runners avoid cross compilers.
- **Certificates**: the CLI reads the system store (or `SSL_CERT_FILE`) and falls
  back to the roots bundled in the binary when there is none, as in
  `debian:*-slim`.
- **npm layout** (`scripts/npm-packages.mjs`): `@envilder/cli-<os>-<cpu>` holds
  one binary and declares `os` and `cpu`. `envilder` lists the six as
  `optionalDependencies` at its exact version, so npm installs only the one that
  matches, and its `bin` is a launcher (`src/cli/npm/launcher.js`) that
  runs it with the same arguments, streams, signals and exit code. There is no
  install script and nothing is downloaded after the install, so
  `--ignore-scripts`, `npx envilder` and `pnpm dlx envilder` work. When the
  platform package is missing (`--omit=optional`, or a lock file that left it
  out) the launcher says how to fix it (ADR-0010).
- With npm the launcher is a Node.js process in front of the binary. Running
  without Node.js needs the binary from somewhere else, which is not decided.

### 7. The GitHub Action Stays on Node.js

The action runs `github-action/dist/index.js`, built from the TypeScript core.
Switching it needs:

- in the native CLI, what only the action does: export to `GITHUB_ENV`, mask
  values, the `command` input run with bash, the `env-file-path` output and its
  own error presentation;
- binaries at a place the action can download from by version, for example
  assets of the GitHub release, with a checksum or attestation check, for every
  runner OS and architecture;
- `action.yml` and `github-action/action.yml` choosing the binary of the runner
  instead of setting up Node.js, and `publish-action.yml` releasing it.

Until then the TypeScript code the action is built from stays, whatever happens
to the Node.js CLI.

### 8. Cutover Checklist

Before the Node.js CLI (`src/envilder/apps/cli`) is deleted:

- [ ] Every command runs in the native CLI and the parity suite passes on the
  six platforms.
- [ ] Sign-in was tried against real AWS and Azure accounts with each method
  users rely on (environment keys, profiles, SSO, roles, managed identity,
  Azure CLI).
- [ ] Certificates and proxies are decided: Node.js ships its own roots and
  reads `NODE_EXTRA_CA_CERTS`, the native CLI prefers the system store.
- [ ] The packages ship the licence notices of the crates compiled into them.
- [ ] It is accepted that `envilder` no longer exports a JavaScript entry point
  (`main`, `lib/`).
- [ ] The publish workflow builds the matrix, publishes the six platform
  packages before `envilder`, and also runs on changes to the crates.
- [ ] The documentation says which platforms are supported.

Manual steps for the owner:

1. Confirm the npm account that publishes `envilder` can publish under the
   `@envilder` scope (it holds `@envilder/sdk`). The six
   `@envilder/cli-*` names were free on 2026-12-30.
2. Publish each platform package once by hand with two-factor authentication:
   npm configures trusted publishing in the settings of an existing package.
3. For each of the seven packages, set the trusted publisher to the workflow
   that publishes, and allow `npm publish`. A new configuration expires if no
   publish uses it within two days.

## Alternatives Considered

- **.NET as the core**: with Native AOT it can be called from other languages,
  but Node.js would need one native library per platform, and its WebAssembly
  output carries the .NET runtime.
- **Keep TypeScript as the core**: Python and .NET would need a JavaScript
  engine to call it.
- **Keep the copies and add a conformance suite**: finds drift, but every rule
  is still written four times.
- **An install script that downloads the binary**: breaks with
  `--ignore-scripts`, offline installs and pnpm's default.
- **All binaries in one npm package**: every install would download six.
- **glibc Linux binaries**: see packaging above.
- **`wasm-bindgen` or `napi-rs`**: more tooling, and per-platform packages in
  the second case, for an interface of a few functions.

## Consequences

### Positive

- A rule is written and tested once.
- The WebAssembly module cannot leak a secret by itself: it has no access to the
  outside.
- The path to a CLI without Node.js reuses this code.

### Negative

- A new language in the repository. Changing a rule needs Docker and
  `pnpm core:build`, plus `pnpm build:gha`.
- The generated module adds about 0.5 MB to the npm package before compression
  and to the GitHub Action bundle, and its diff cannot be reviewed: the CI
  rebuild is what proves it matches the sources.
- The JSON and URL parsers are no longer those of Node.js. Results are the
  same except in edge cases. Everywhere the core reads a map file, more than
  128 nested levels are invalid JSON. When checking a map file
  (`envilder validate`), text escapes with half a surrogate pair and numbers out
  of range are also invalid JSON, a rejected name with half a surrogate pair is
  shown with U+FFFD in its place, a URI whose internationalized host has
  invalid encoding is rejected, and keys that look like integers are reported
  in document order instead of first.
- Reading and updating a map file explain two mistakes that used to surface as
  JavaScript errors: a `$config.provider` that is not text, and a
  `$config.vaultUrl` that is not text with the `azure` provider. A map file that
  is only `null` is reported as invalid JSON.

## When to Reconsider

- If loading the module becomes a visible part of the start-up time.
- If phase 3 finds a runtime where the core cannot be embedded cleanly: keep
  that SDK's own rules and test them against the core instead.
