# ADR-0016: Repository Layout

## Status

Accepted. Extends [ADR-0006](./0006-monorepo-structure.md), which keeps every
component in one repository: this ADR decides where each one lives inside it.

## Context

Each component arrived with the layout its ecosystem suggests. The result is
four folders named `src` inside the root `src`, tests that follow the path of
their source file in some components and not in others, several test files for
one source file, and helpers mixed with tests. Finding the test of a file means
knowing the habits of that component.

[ADR-0015](./0015-shared-rust-core.md) adds a shared core and a native CLI, so
more folders are about to move. The rules have to be written down first.

## Decision

### 1. Rules

One set of rules applies to every language, without exceptions: `src` and `tests`
are separate root folders, no folder inside `src` is named `src`, `tests` mirrors
`src` with one test file per source file, tests of no single file go in `e2e/`,
and test helpers go in `support`, the only name exempt from the mirror.

The full rules, and the table with the place of each kind of file, are in
[Where everything goes](../../CONTRIBUTING.md#where-everything-goes). That is the
only full copy: other documents link to it.

### 2. Target tree

```text
src/
  core/                 Shared rules in Rust
  cli/                  The only CLI
    npm/                npm packaging of the binary
  sdks/
    dotnet/
    nodejs/
    python/
  apps/
    website/
      app/              Pages, components and styles
    website-stats/      Lambda behind the numbers of the home page
  iac/
  scripts/              Scripts shared by several components
  envilder/             Node.js CLI and GitHub Action, until they are replaced
tests/                  The same tree
e2e/                    Tests that cover no single file
```

| Before | Target | Notes |
| --- | ------ | ----- |
| `src/envilder-core/` | `src/core/` | Moved, without its inner `src` |
| `src/envilder-cli/` | `src/cli/` | Moved, without its inner `src`; the content of `apps/cli` moved up |
| `src/sdks/nodejs/src/` | `src/sdks/nodejs/` | The names of the SDK folders do not change |
| `src/website/` | `src/apps/website/` | Its inner `src` becomes `app` |
| `src/lambdas/adoption-stats/` | `src/apps/website-stats/` | Only the folder name changes, not the AWS resource |
| `scripts/` | `src/scripts/` | A script of a single project stays with that project |
| `src/envilder/` | `src/envilder/` | Stays until the native CLI replaces it |

`src/cli/pypi/` is reserved for a pip packaging of the same binary. It is not
created yet, and it needs another package name: `envilder` on PyPI is already
the Python SDK.

Each component moves in its own pull request. Until then the current paths are
the valid ones.

### 3. Automatic check

`scripts/check-repository-layout.mjs` checks the nested `src` folders,
the mirror and the place of the helpers on the tracked files. It runs in `pnpm lint` and in the `repository-layout.yml` workflow.

`scripts/check-repository-layout.pending.txt` holds the paths that already broke
a rule. A path that breaks a rule and is not listed fails the check, and so does
a listed path that no longer breaks one. Fixing a path therefore removes its
line in the same change.

The check reads names, not contents:

- **Inner `src` folders do not count for the mirror.** The check drops them from
  the path of a source file, so `src/website/src/utils/markdown.ts` is
  mirrored by `tests/website/utils/markdown.test.ts`. The tests already
  have that layout. Each inner folder is one pending path, instead of one for
  every test below it.
- **The root `scripts/` is mirrored by `tests/scripts/`**, the same place its
  tests keep after the move to `src/scripts/`.
- **A helper is any other code file under `tests`.** A test with the wrong affix
  is reported too, because the check sees it as a helper out of place.
- **A test inside `support` still has to mirror a source file.** The exemption is
  for helpers only.
- When no source file has the name of the test, the check cannot know its
  subject. It asks to merge the test or to move it to `e2e/`.

## Rationale

| Reason | Detail |
| ------ | ------ |
| Predictable | The path of a source file gives the path of its test, and the other way round |
| Cohesive | A source file with several test files often has several responsibilities: one test file makes that visible |
| One vocabulary | A contributor learns the layout once, not once per language |
| Enforced | A rule that only lives in a document drifts, as the current tree shows |

## Alternatives Considered

### Follow the convention of each ecosystem

`src` inside a Rust crate, an Astro site or an npm package is what their tools
expect by default.

**Rejected:** it is the current state. The tools accept another path in their
configuration (`[lib] path` in Cargo, `srcDir` in Astro, `rootDir` in
TypeScript).

### Tests next to the source

**Rejected:** .NET and Python packages would have to exclude them from what they
publish, and the repository already separates both trees.

### Move everything first and add the check at the end

**Rejected:** one change would touch every component and its workflows, and new
files could break the rules while it is open.

## Consequences

### Positive

- The remaining work is a list in the repository that each change makes shorter.
- New code follows the rules from the first day.

### Negative

- Cargo, Astro and TypeScript need explicit paths instead of their defaults.
- Merging several test files into one makes long files in some places.
- Moving files makes `git blame` and open branches harder to follow.
- The check cannot tell a new line in the pending list from an old one: a
  reviewer has to reject additions.

## When to Reconsider

- If a tool cannot work without a folder named `src`.
- If the pending list stops getting shorter: the rule behind the remaining paths
  may be the wrong one.
