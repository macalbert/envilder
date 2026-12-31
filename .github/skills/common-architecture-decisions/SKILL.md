---
name: common-architecture-decisions
description: >-
  Index of Architecture Decision Records (ADRs) for cross-cutting technical
  decisions. Use when making design choices, reviewing proposals for consistency
  with prior decisions, or onboarding to understand why specific tools or
  patterns were chosen. Covers test tooling, SDK architecture, code quality,
  and acceptance test infrastructure.
user-invocable: false
---

# Architecture Decision Records

This skill provides an index of ADRs that document cross-cutting technical
decisions in the Envilder project. Load this skill to understand the rationale
behind tooling choices and architectural patterns before proposing changes.

## When to Use

- Before proposing a new library or tool (check if there's an existing decision)
- When reviewing code that seems inconsistent with project conventions
- When adding a new SDK and need to follow established patterns
- When onboarding and need to understand "why" behind technical choices
- Before writing tests: check ADR-0002 for the correct tooling per stack

## ADR Index

| ADR | Title | Scope | Key Decision |
| --- | ----- | ----- | ------------ |
| [ADR-0001](../../../docs/adr/0001-sdk-acceptance-test-infrastructure.md) | SDK Acceptance Test Infrastructure | All SDKs | TestContainers + LocalStack (AWS and Azure); container wrappers with explicit lifecycle; `envilder.json` as single source for test tokens |
| [ADR-0002](../../../docs/adr/0002-test-tooling-per-stack.md) | Test Tooling per Stack | All stacks | Vitest (TS), xUnit+NSubstitute+AwesomeAssertions (NET), pytest+unittest.mock (Py) |
| [ADR-0003](../../../docs/adr/0003-sdk-architecture-pattern.md) | SDK Architecture Pattern | All SDKs | Three-layer (Domain→App→Infra), no DI framework, facade as primary API, internal factory |
| [ADR-0004](../../../docs/adr/0004-code-quality-tooling.md) | Code Quality and Formatting | All stacks | Biome (TS), dotnet format (.NET), black+isort (Py); Secretlint for credentials |
| [ADR-0005](../../../docs/adr/0005-sdk-integration-tiers.md) | SDK Integration Tiers | All SDKs | Three tiers (Facade, Builder, Framework); Tier 3 separate package; .NET exception; community-driven |
| [ADR-0006](../../../docs/adr/0006-monorepo-structure.md) | Monorepo Structure | All components | Single repo, independent releases per component via version-bump detection, no orchestrator |
| [ADR-0007](../../../docs/adr/0007-trunk-based-development.md) | Trunk-Based Development | All components | Single main branch, short-lived feature branches, squash merge, feature flags for incomplete work |
| [ADR-0008](../../../docs/adr/0008-map-file-schema.md) | Map-File Schema Specification | All components | JSON Schema v1, `$` prefix reserved, `$config` strict fields, `file` provider for testing (planned), `EnvilderOptions.FromFile` (planned) |
| [ADR-0009](../../../docs/adr/0009-sdk-dependency-compatibility-policy.md) | SDK Dependency Compatibility Policy | All SDKs | Minimum viable engine + dep versions in published SDKs; devDeps unconstrained; acceptance tests verify minimum |
| [ADR-0013](../../../docs/adr/0013-verification-first-agent-workflow.md) | Verification-First Agent Workflow | AI workflow | Independent verification contracts, intent-specific oracles, isolated implementation, review, and final evaluation |
| [ADR-0014](../../../docs/adr/0014-localstack-azure-key-vault-emulator.md) | Azure Key Vault Emulator | All test suites | LocalStack for Azure replaces Lowkey Vault; vault created through ARM; local managed identity token endpoint for `DefaultAzureCredential` |
| [ADR-0015](../../../docs/adr/0015-shared-rust-core.md) | One Shared Core in Rust | All components | Rules written once in `src/envilder-core`; Node.js loads it as committed WebAssembly; phases: core, SDKs, native CLI; never two CLIs |
| [ADR-0016](../../../docs/adr/0016-repository-layout.md) | Repository Layout | All components | No `src` inside `src`; `tests` mirrors `src` one to one; tests of no single file in `e2e/`; helpers in `support`; checked by `scripts/check-repository-layout.mjs` |

## Quick Reference: Test Doubles per Stack

| Stack | Mock/Spy | Stub | Fake (data) | Dummy |
| ----- | -------- | ---- | ----------- | ----- |
| TypeScript | `vi.fn()` / `vi.mock()` | `vi.fn().mockResolvedValue()` | inline | inline |
| .NET | NSubstitute (`Received()`) | NSubstitute (`.Returns()`) | Bogus (Mother pattern) | AutoFixture |
| Python | `unittest.mock.Mock` / `AsyncMock` | `Mock(return_value=...)` | inline / fixtures | inline |

## Quick Reference: Container Testing

| Stack | Package | AWS | Azure |
| ----- | ------- | --- | ----- |
| TypeScript | `testcontainers` | `@testcontainers/localstack` | Custom (LocalStack for Azure) |
| .NET | `Testcontainers` | `Testcontainers.LocalStack` | Custom (LocalStack for Azure) |
| Python | `testcontainers` | `testcontainers[localstack]` | Custom (LocalStack for Azure) |

## Rules

1. **Before adding a new testing tool**: Check ADR-0002. If not listed, propose
   an ADR amendment or new ADR.
2. **Before changing SDK public API surface**: Check ADR-0003. All SDKs must
   follow the same facade/builder/client pattern.
3. **Before changing formatters or linters**: Check ADR-0004. Changes affect CI
   and all contributors.
4. **Before changing acceptance test infrastructure**: Check ADR-0001. Container
   wrappers, token resolution, and CI patterns are standardized.

## Creating a New ADR

Use the format in `docs/adr/`:

```markdown
# ADR-NNNN: Title

## Status
Proposed | Accepted | Deprecated | Superseded by ADR-XXXX

## Context
Why this decision is needed.

## Decision
What we chose and the details.

## Consequences
### Positive
### Negative

## When to Reconsider
```

Number sequentially. Keep scope focused: one decision per ADR.
