# AGENTS.md

Multi-runtime secret management platform. Centralizes environment variables from
AWS SSM Parameter Store or Azure Key Vault via a Git-versioned map-file format.

## Setup

- **Runtime**: Node.js 22.12+, pnpm 11+
- **Optional** (for e2e tests): Docker (LocalStack for AWS and Azure)
- Install: `pnpm install`

## Build & Validate

```bash
pnpm build              # TypeScript compilation
pnpm test               # Vitest with coverage
pnpm lint               # Secretlint + Biome check + tsc --noEmit + test and layout checks (read-only)
pnpm format:check       # Biome format check (read-only)
pnpm build:gha          # Bundle GitHub Action into github-action/dist/index.js
pnpm verify:gha         # Fails if GHA bundle is stale
pnpm core:check         # Rust core: rustfmt, clippy and tests (Docker)
pnpm core:build         # Regenerates the WebAssembly module of the Rust core (Docker)
pnpm cli:check          # Native CLI: rustfmt, clippy and tests (Docker)
pnpm cli:build          # Linux binary of the native CLI, in src/cli/dist (Docker)
```

Always run before committing: `pnpm lint && pnpm test && pnpm verify:gha`

## SDK Workspaces

| SDK | Path | Build | Test |
|-----|------|-------|------|
| .NET | `src/sdks/dotnet/` | `dotnet build src/sdks/dotnet/Envilder.sln` | `dotnet test tests/sdks/dotnet/` |
| Python | `src/sdks/python/` | n/a | `make test-sdk-python` (requires `uv`, Docker) |
| Node.js | `src/sdks/nodejs/` | `cd src/sdks/nodejs && pnpm build` | `cd tests/sdks/nodejs && pnpm vitest run` |

## Project Structure

```text
src/envilder/apps/cli/       CLI entry point (commander)
src/envilder/apps/gha/       GitHub Action entry point
src/envilder/apps/shared/    Shared DI container configuration
src/core/                    Shared rules in Rust, embedded in the CLI and GHA (ADR-0015)
src/cli/                     Native CLI in Rust, not published yet (ADR-0015)
src/envilder/core/domain/    Pure business logic, ports, errors
src/envilder/core/application/ Command/Handler use cases
src/envilder/core/infrastructure/ Provider adapters (AWS, Azure)
src/sdks/{dotnet,python,nodejs}/ Independent runtime SDKs
src/website/                 Astro documentation website
src/lambdas/adoption-stats/  Private .NET Lambda behind the home page numbers
skills/envilder/             Public Agent Skill for Envilder users (not for contributors)
tests/                       Mirrors src/ structure
e2e/                         Tests that cover no single file (TestContainers)
```

**Folder rules (mandatory):** no `src` inside `src`; `tests` mirrors `src`, one
test file per source file; tests of no single file go in `e2e/`, helpers in
`support`. Before creating a file, read
[Where everything goes](../CONTRIBUTING.md#where-everything-goes).

## Gotchas

- After any code change touching CLI or GHA, run `pnpm build:gha`: CI will
  reject stale bundles via `pnpm verify:gha`.
- After changing `src/core/`, run `pnpm core:check`, `pnpm core:build`
  and then `pnpm build:gha`, and commit the generated files: CI rebuilds the
  module and rejects a stale one. The Rust toolchain runs in Docker,
  natively on x64 and arm64.
- `src/cli/` has to behave exactly like the Node.js CLI: change both
  together. `e2e/native-cli/` compares them when `ENVILDER_NATIVE_BIN`
  points to the binary (CI does, on Linux and Windows), and is skipped
  otherwise. On Windows and macOS the Linux binary of `pnpm cli:build` only
  runs inside a Linux container.
- `pnpm format` **writes** files (Biome --write). Use `pnpm format:check` for
  validation only.
- Claude Code loads `.claude/skills/` and `.claude/agents/`, which
  `pnpm claude:sync` generates from `.github/`. Edit the sources in `.github/`,
  run it and commit both: `pnpm lint` fails when they differ.
- SDKs are independent: they share the map-file format but have zero code
  dependency on the TypeScript core.
- `skills/envilder/` documents CLI options, Action inputs, SDK APIs and
  supported providers. `tests/skills/envilder/` fails when they drift: update
  the skill in the same change.
- After changing the English text of a docs page, run `pnpm docs:dates` and
  commit `src/website/src/i18n/docs-dates.json`: it keeps each page's
  `dateModified` accurate, and `tests/website` fails when it is stale.
- `src/website/public/<32 hex>.txt` is the public IndexNow key file (its
  content is its own name; it is not a secret). The website deploy compares
  each built page with the live one before `cdk deploy`, then notifies
  IndexNow of the changed URLs afterwards via
  `src/website/scripts/indexnow.mjs` (`--dry-run` prints the payload without
  sending). Both steps are `continue-on-error`, so they never fail a deploy.
  Do not rename or remove the key file, and do not list it in the sitemap.
- E2E tests require Docker running (LocalStack AWS + LocalStack Azure containers).

## Architecture Reference

Detailed architecture, DI patterns, coding conventions, and extension guides
are in `.github/copilot-instructions.md`. Path-specific rules are in
`.github/instructions/`. Custom agent definitions are in `.github/agents/`.

## Mandatory Skill Loading

**Before performing any task**, check if a relevant skill applies in
`.github/skills/`. If it does, load and follow its procedure completely.

Critical skills that are commonly missed:

| Task | Skill to load |
|------|---------------|
| Planning or implementing any change | `common-verification-first` |
| Creating/updating a PR | `workflow-pr-sync` |
| Committing code | `workflow-smart-commit` |
| Writing tests | `common-testing-conventions` + stack-specific (`core-testing`, `python-testing`, `dotnet-test-doubles`) |
| Reviewing code | `code-review-perspectives` |
| Investigating bugs | `code-bug-investigation` |
| Making design decisions | `common-architecture-decisions` (check ADRs first) |
| Touching security-sensitive code | `common-security` |

**Never skip a skill's template, checklist, or procedure.** If a skill defines
a mandatory format (e.g., PR body template, commit message format, test naming),
follow it exactly.
