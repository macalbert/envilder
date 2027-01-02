# Copilot Skills & Agents

This directory contains VS Code Copilot agent customizations for the Envilder
repository: **skills** (reusable knowledge modules) and **agents** (specialized
personas that orchestrate work).

## How It Works

```text
User ──→ Agent (persona + workflow) ──→ loads Skills (domain knowledge)
                                    ──→ delegates to Sub-agents
```

- **Skills** live in `.github/skills/{name}/SKILL.md`: domain knowledge,
  conventions, and procedures that agents load on demand.
- **Agents** live in `.github/agents/{name}.agent.md`: personas with specific
  tools, workflows, and delegations.
- **Instructions** live in `.github/instructions/`: always-on rules scoped by
  file pattern (architecture boundaries, coding conventions, git).

## Skills (32)

### Category: Code Quality

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `code-bug-investigation` | ✅ | Bug report -> reproduction evidence -> verification-ready root cause |
| `code-quality-crap` | ✅ | CRAP score formula, thresholds, when to split methods |
| `code-refactoring` | ✅ | Smell catalog, safe incremental refactoring patterns |
| `code-review-perspectives` | ✅ | 5 analysis perspectives: correctness, architecture, security, conventions, complexity |

### Category: Common (auto-loaded, not user-invocable)

| Skill | Purpose |
|-------|---------|
| `common-architecture-decisions` | ADR index: check before proposing changes |
| `common-git` | Conventional commits, branching, PR workflow |
| `common-security` | Secret handling, Secretlint, OIDC, input validation |
| `common-testing-conventions` | AAA pattern, naming, assertions across all stacks |
| `common-verification-first` | Intent classification, independent contracts, evidence, and role ownership |

### Category: Stack-Specific Testing

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `core-testing` | ✅ | Vitest conventions for Envilder TypeScript core |
| `dotnet-test-doubles` | ✅ | Bogus, AutoFixture, NSubstitute, WireMock patterns |
| `python-testing` | ✅ | pytest conventions, mocking, async testing |
| `typescript-cdk-testing` | ✅ | CDK snapshot tests, Template.fromStack() assertions |

### Category: SDK

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `sdk-acceptance-testing` | ✅ | TestContainers + LocalStack (AWS and Azure) patterns |
| `sdk-release-checklist` | ✅ | New SDK or version release checklist |

### Category: Documentation

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `doc-maintenance` | ✅ | Changelog entries, README updates, doc format |
| `doc-sync` | ✅ | Audit docs vs code drift across website/READMEs/docs |

### Category: Website

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `website-content-strategy` | ✅ | Audience-aware copy (developers + CTOs) |
| `website-design-system` | ✅ | Themes, CSS variables, breakpoints, components |
| `website-i18n` | ✅ | i18n workflow: type def → locale files → pages |
| `website-responsive-validation` | ✅ | Playwright viewport validation procedure |

### Category: Workflow

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `workflow-pr-sync` | ✅ | Create/update PR with auto-generated title+description |
| `workflow-smart-commit` | ✅ | Stage + conventional commit from diff analysis |

### Category: Planning

| Skill | Invocable | Purpose |
|-------|-----------|---------|
| `grill-me` | ✅ | Stress-test a plan: interview relentlessly |
| `to-issues` | ✅ | Break plan into vertical-slice GitHub issues |
| `zoom-out` | `/zoom-out` only | Map modules/callers at higher abstraction level |

## Agents (7)

| Agent | Role | Delegates to |
|-------|------|-------------|
| **Change Orchestrator** | Coordinates one coherent verification-first change | Contract Verifier, Implementer, Reviewer, Final Verifier |
| **Contract Verifier** | Owns independent verification contracts | n/a |
| **Implementer** | Edits solution artifacts against a frozen contract | n/a |
| **Reviewer** | Read-only candidate and change-set evaluation | n/a |
| **Final Verifier** | Runs fresh final evidence with enforced read-only tools | n/a |
| **Content Designer** | Coordinates content outcomes without direct edits | Change Orchestrator, Reviewer |
| **PR Resolver** | Resolves comments with one delegated change and commit each | Change Orchestrator, Reviewer |

## Key Properties

### Skill YAML Frontmatter

```yaml
---
name: skill-name              # Must match parent directory name
description: >-               # One-liner for discovery
  What this skill does...
user-invocable: false          # Hide from / menu (optional, default: true)
disable-model-invocation: true # Only via /slash-command (optional)
---
```

### Agent YAML Frontmatter

```yaml
---
name: Agent Name
description: >
  What this agent does...
tools: [read, search, edit, execute, agent]
agents: ['Sub Agent 1', 'Sub Agent 2']
argument-hint: "what to pass"
user-invocable: true
---
```

## Claude Code

`.claude/skills/` and `.claude/agents/` are generated from this directory and
`.github/agents/` by `pnpm claude:sync`. Edit the sources here, then run it.

## Conventions

1. **Naming**: lowercase + hyphens, max 64 chars. Category prefix groups related
   skills (`code-*`, `common-*`, `sdk-*`, `website-*`, `workflow-*`, `doc-*`).
2. **ADR-awareness**: Agents check `docs/adr/` before proposing
   structural changes.
3. **Domain vocabulary**: Use terms from `CONTEXT.md` (map file, provider,
   facade, port, adapter, etc.).
4. **`common-*` skills are auto-loaded** (`user-invocable: false`): they apply
   silently when relevant via instruction file `applyTo` patterns.
5. **`disable-model-invocation: true`** means the skill is only triggered by the
   user typing `/skill-name`: the model won't auto-load it.
6. **Nested delegation** is enabled by
   `chat.subagents.allowInvocationsFromSubagents` in `.vscode/settings.json`.
7. **Portable defaults**: Agents omit `model` intentionally so the host selects
   an available model, and use only the common `read`, `search`, `edit`,
   `execute`, and `agent` aliases. Alias mappings and support vary by host;
   preflight actual capabilities. A coordinator returns a `BLOCKED` result when
   the host cannot propagate required tools or preserve nested delegation and
   worker tool boundaries.
8. **Inheritance envelopes**: Change Orchestrator, Content Designer, and PR
   Resolver expose `[read, search, edit, execute, agent]` so filtering hosts can
   pass required tools through every ancestor. Exposure never authorizes
   coordinator artifact edits or Change Orchestrator repository commands.
   Worker tool lists and host approval gates remain unchanged. See
   [the normative policy](common-verification-first/SKILL.md#capability-exposure-and-inheritance).

## Influences

- [Matt Pocock's skills](https://github.com/mattpocock/skills): Patterns adopted:
  `grill-me`, `to-issues`, `zoom-out`, "build a feedback loop first" philosophy
  in bug investigation, deep modules heuristic in design planning, and the
  `CONTEXT.md` domain glossary convention.
- [VS Code Copilot docs: Nested subagents](https://code.visualstudio.com/docs/copilot/agents/subagents#_nested-subagents):
  Basis for the coordinator and specialized worker topology.
- [TDD in the Agent Loop](https://martinfowler.com/articles/exploring-gen-ai/tdd-in-the-agent-loop.html):
  Directional evidence for separating executable verification from microscopic
  implementation ritual.
