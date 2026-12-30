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

Write the rules once, in a Rust crate (`src/envilder-core`), and call it from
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

A change that moves a rule deletes the copy it replaces. The first use case is
the map file check, used by `envilder validate` and by the GitHub Action before
calling a provider.

### 2. What Stays in Each Language

The core receives text and options and returns results: it does no I/O, reads
no environment and holds no state.

The rules stay in the core. The I/O of the command line (AWS, Azure, processes
and files) lives in a second crate, `src/envilder-cli`, with its own use cases,
ports and adapters. It depends on the core and is never compiled to
WebAssembly. Calls to AWS and Azure made by the SDKs stay in each language.

### 3. WebAssembly for Node.js

Node.js loads the core as WebAssembly behind a port (`IMapFileValidator`), so
the application layer does not know about Rust. One file runs on every
platform, with no native binaries per operating system and no install script.

- The module exports three functions (`allocate`, `release` and
  `validate_map_file`) and exchanges JSON as UTF-8. It imports nothing, so it
  cannot reach files, the network or the environment.
- The module is embedded as base64 in a generated TypeScript file that is
  committed, like the GitHub Action bundle. The npm package and the
  single-file Action bundle need no extra asset, and contributors who do not
  touch the rules need no Rust. CI rebuilds it and fails when it is stale.

How Python and .NET load the core is decided in phase 3.

### 4. Same Architecture and Conventions

Both crates follow the layers of the TypeScript code
(`domain` / `application` / `infrastructure`, plus `apps` in the CLI), and their
tests follow `common-testing-conventions` in mirrored folders
(`tests/envilder-core`, `tests/envilder-cli`). While both command lines exist,
`tests/envilder-cli` also runs the same arguments through each of them and
compares output, streams and exit code.

| Category | Tool |
| -------- | ---- |
| Test framework and assertions | `cargo test`, `assert_eq!` |
| Format | `rustfmt` |
| Lint | `clippy`, warnings are errors |
| Dependencies | `serde`, `serde_json`, `url` in the core; `terminal_size` and `enable-ansi-support` in the CLI |

`unsafe` is denied in the whole crate except the file that exports the
WebAssembly functions.

The toolchain runs in the official Rust image, pinned by digest
(`scripts/rust-docker.mjs`): Docker is the only requirement, and everyone builds with
the same compiler, natively on x64 and arm64. Cargo names symbols after the
machine that compiles
([rust-lang/cargo#8140](https://github.com/rust-lang/cargo/issues/8140)), which
changes the bytes of the module, so `portable-rustc.sh` replaces that name with
the package and its version. CI rebuilds the module on both architectures.

The image only builds for Linux, so CI also builds and tests the CLI on Windows
with the toolchain of the runner, at the same version.

## Alternatives Considered

- **.NET as the core**: with Native AOT it can be called from other languages,
  but Node.js would need one native library per platform, and its WebAssembly
  output carries the .NET runtime.
- **Keep TypeScript as the core**: Python and .NET would need a JavaScript
  engine to call it.
- **Keep the copies and add a conformance suite**: finds drift, but every rule
  is still written four times.
- **`wasm-bindgen` or `napi-rs`**: more tooling, and per-platform packages in
  the second case, for an interface of three functions.

## Consequences

### Positive

- A rule is written and tested once.
- The core cannot leak a secret by itself: it has no access to the outside.
- The path to a CLI without Node.js reuses this code.

### Negative

- A new language in the repository. Changing a rule needs Docker and
  `pnpm core:build`, plus `pnpm build:gha`.
- The generated module adds about 0.5 MB to the npm package before compression
  and to the GitHub Action bundle, and its diff cannot be reviewed: the CI
  rebuild is what proves it matches the sources.
- During phase 1 some rules exist twice. Today those are the environment
  variable name rule, the default provider, and the messages for an
  unsupported provider and a missing field, still used in TypeScript to write
  `.env` files and to create providers. They move with those use cases, and
  tests compare both copies until then.
- The JSON and URL parsers are no longer those of Node.js. Results are the
  same except in edge cases: text escapes with half a surrogate pair, numbers
  out of range and more than 128 nested levels are now invalid JSON, a URI
  whose internationalized host has invalid encoding is rejected, and keys that
  look like integers are reported in document order instead of first.

## When to Reconsider

- If loading the module becomes a visible part of the start-up time.
- If phase 3 finds a runtime where the core cannot be embedded cleanly: keep
  that SDK's own rules and test them against the core instead.
