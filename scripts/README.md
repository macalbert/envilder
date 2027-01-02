# Scripts

This directory contains utility scripts for the Envilder project.

## `pack-and-install.ts`

This script is used to build the Envilder project, create a local tarball package (similar to `npm pack`),
and then install it globally from the local tarball. This allows for testing the `envilder` CLI as if it were
installed from npm, ensuring that packaging and global installation work correctly.

### Usage

You can run this script using the following npm command defined in `package.json`:

```bash
npm run local:install
```

This command will first build the project (`pnpm build`) and then execute `pack-and-install.ts`.
Behind the scene it runs:

```bash
pnpm build
pnpm exec tsx scripts/pack-and-install.ts
```

You can also run this command directly if you prefer.

## `claude-files.mjs`

Writes the files that let Claude Code load the skills and agents of `.github/`.
Each file in `.claude/skills/` and `.claude/agents/` keeps the description of its
source and points to it, so the instructions are written once.

```bash
pnpm claude:sync                       # regenerate after changing a source
node scripts/claude-files.mjs --check  # fail when they differ (part of pnpm lint)
```

## `core.mjs`

Checks and builds the shared Rust core (`src/core`) inside the official
Rust image, pinned by digest. It needs Docker and nothing else, on Windows, macOS
or Linux, and x64 and arm64 machines build the same bytes.
Downloads are kept in the Docker volumes `envilder-core-rustup` and
`envilder-core-cargo`; every run compiles from scratch, so checkouts never share
build output.

```bash
pnpm core:check     # rustfmt, clippy and tests
pnpm core:format    # format sources and tests
pnpm core:build     # regenerate envilderCoreWasm.generated.ts
pnpm core:verify    # fail when the committed module does not match the sources
pnpm core:coverage  # write src/core/coverage/lcov.info
```

The `rust-core` job of `tests.yml` runs `core:check` and `core:verify`.

## `release-notes.mjs`

Builds the title and body of a GitHub release from the version's section in
`docs/changelogs/`, so the release always matches the changelog at the
released commit. The publish workflows (`publish-npm.yml`,
`publish-npm-sdk.yml`, `publish-nuget.yml`, `publish-pypi.yml`) run it before
publishing, so a version without a changelog section fails before anything is
released.

```bash
node scripts/release-notes.mjs --component=cli --version=0.19.0 --out=release-notes.md
```

`--component` is `cli`, `sdk-nodejs`, `sdk-dotnet` or `sdk-python`. The
previous tag is the highest `MAJOR.MINOR.PATCH` tag of the same component, and
the PR list comes from GitHub's generated release notes, so the `gh` CLI must
be authenticated (`GH_TOKEN` in CI). `--dry-run` replaces `--out`: it prints
the rendered notes without calling GitHub (the PR list stays empty) or writing
any output, and `changelog-check.yml` uses it on PRs. The optional title and
summary come from a `<!-- release ... -->` comment in the changelog section
(see the `doc-maintenance` skill).

## `check-released-changelogs.mjs`

Fails when a change adds lines to a changelog section whose version is already
tagged (for example `## [0.19.0]` when `v0.19.0` exists). Release notes are
built from the changelog at the tag, so such entries would describe code that
did not ship: they belong in a new version section. The
`changelog-check.yml` workflow runs it on PRs that touch `docs/changelogs/`,
against the merge base with `main`.

```bash
node scripts/check-released-changelogs.mjs --base=origin/main
```

To correct an already released section on purpose, label the PR
`changelog-correction` and the check is skipped.

## `check-test-try-blocks.mjs`

Fails when a test runs a `try` block. Tests are Vitest `it`/`test` callbacks
(including `.only`, `.skip`, `.each`), xUnit `[Fact]`/`[Theory]` methods and
pytest `Should_*` functions (the `python_functions` rule in
`tests/sdks/python/pyproject.toml`). A `try` counts when it is in the test
body or in a function or method of the same file that the test calls,
directly or through other helpers: a helper is just a way to share or tidy
the test's own code. Tests clean up with framework teardown (`afterEach`,
`onTestFinished`, `IAsyncLifetime`, pytest `yield` fixtures) and check errors
with throw assertions, so a `try` there hides a failure or skips an assertion
(see the `common-testing-conventions` skill). Hooks, callbacks registered
with `onTestFinished` or `onTestFailed`, helpers that only those call, and
code in other files (such as `tests/support/` and the LocalStack fixtures) are
not checked.

The check reads source text, not a syntax tree, and follows helpers by name
within the file. A name that a test or helper declares at the top level of
its own body (a variable, or a nested or local function) shadows a helper of
the same name, so it is not followed. A declaration inside a nested block or
function does not shadow it, so the helper is still followed: the check may
then report a `try` the test never runs (rename one of the functions), but it
never misses one.

It scans tracked files only and has no dependencies. `pnpm lint` runs it, and
`test-try-blocks.yml` runs it on PRs that touch tests.

```bash
node scripts/check-test-try-blocks.mjs
```

## `check-repository-layout.mjs`

Fails when a tracked path breaks the
[folder rules](../CONTRIBUTING.md#where-everything-goes): a folder named `src` inside
the root `src`, a test that does not mirror a source file, or a test helper
outside a `support` folder. Each error names the path and where it belongs.

`check-repository-layout.pending.txt` lists, one per line, the paths that
already broke a rule when the check was added. The check also fails for a
listed path that no longer breaks a rule, so remove its line in the same
change. Do not add lines.

It reads `git ls-files`, so run `git add` on moved files first. It has no
dependencies. `pnpm lint` runs it, and `repository-layout.yml` runs it on PRs.

```bash
node scripts/check-repository-layout.mjs
```

## Publishing Workflows

### GitHub Action Publishing (`.github/workflows/publish-action.yml`)

The GitHub Action publish workflow bundles the action into a single optimized minified file using esbuild,
making it fast to load and ready to use without any build steps for users.

**The Solution:**

The workflow is started manually (`workflow_dispatch`) with a `version` input
(`MAJOR.MINOR.PATCH`, without the `v` prefix or leading zeros; anything else fails fast).

1. Uses esbuild to bundle compiled JavaScript + all dependencies → single minified `github-action/dist/index.js`
2. Validates the `version` input and checks whether tag `v<version>` already exists
3. **New version** (no tag yet):
   1. Builds bundle with `pnpm build:gha`, with minification configured in the
      esbuild script
   2. Commits the generated `github-action/dist/index.js` and root `action.yml`
      to current branch
   3. Creates and pushes the version tag (e.g., `v0.7.0`)
   4. Moves the major tag (e.g., `v0`) to the new version
   5. Creates the GitHub release
4. **Existing version** (tag already created, e.g. by `publish-npm.yml` when the
   CLI and the Action share a version):
   1. Checks out the existing tag, asserts that `github-action/dist/index.js`,
      `github-action/action.yml` and `action.yml` are tracked in it, and runs
      `pnpm verify:gha` against it (fails if any file is missing or stale)
   2. Moves the major tag (e.g., `v0`) to that tag; no commit, version tag or
      release is created

This approach ensures:

- ✅ Users can use the action immediately without building
- ✅ Single optimized minified bundle with all dependencies
- ✅ Fast startup time (no node_modules resolution)
- ✅ Re-running for an existing version is safe: it never re-creates the version tag, and only moves the major tag after the bundle is verified
  - ⚠️ The major tag always follows the dispatched version, so dispatching a version older than the one `v0` points to moves `v0` backwards. Always dispatch the latest published version.
- ✅ Repository stays ultra-clean (only the minified bundle and the action manifests are tracked, no source maps or type definitions)

**Key workflow steps:**

The version is passed to every `run` block through the `VERSION` environment
variable (never interpolated with `${{ inputs.version }}` inside shell code),
and tags are always referenced as `refs/tags/...` so a branch with the same
name is never picked up.

```yaml
env:
  VERSION: ${{ inputs.version }}

steps:
  - name: 🔍 Check if Already Published
    id: version-check
    run: |
      if git rev-parse -q --verify "refs/tags/v$VERSION" >/dev/null; then
        echo "should_publish=false" >> "$GITHUB_OUTPUT"
      else
        echo "should_publish=true" >> "$GITHUB_OUTPUT"
      fi

  - name: 🕹️ Warp to the Existing Level (Checkout version tag)
    if: steps.version-check.outputs.should_publish == 'false'
    run: git checkout --detach "refs/tags/v$VERSION"

  # ... install pnpm + dependencies (uses the checked-out packageManager) ...

  - name: 🔎 Inspect the Existing Castle (Verify tagged bundle is fresh)
    if: steps.version-check.outputs.should_publish == 'false'
    run: |
      # verify:gha ignores untracked files, so make sure the tag really ships them
      git ls-files --error-unmatch github-action/dist/index.js github-action/action.yml action.yml >/dev/null
      pnpm verify:gha

  # ... new versions only: build, commit bundle, create version tag ...

  - name: ⭐ Collect the Star (Update major tag)
    run: |
      MAJOR_VERSION=$(echo "v$VERSION" | cut -d. -f1)
      TARGET_COMMIT=$(git rev-parse "refs/tags/v$VERSION^{commit}")
      git tag -fa "$MAJOR_VERSION" "$TARGET_COMMIT" -m "⭐ Power-up $MAJOR_VERSION now at v$VERSION"
      git push origin "refs/tags/$MAJOR_VERSION" --force
```

### NPM Package Publishing (`.github/workflows/publish-npm.yml`)

Standard npm publishing workflow - compiled files are included in the package tarball via `package.json`
`files` field.
