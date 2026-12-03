# Coding agent instructions

This file is the shared contract for human and AI contributions. Read `README.md`, `package.json`, and the relevant docs before editing. Requirements belong in the task/specification; implementation facts belong in code and configuration. Surface disagreements instead of silently inventing requirements.

## Working sequence

1. Understand the acceptance criteria and identify affected files and unknowns.
2. Inspect the closest existing feature and reuse its patterns. For substantial work, state a short plan.
3. Implement one complete, reviewable change. Keep unrelated refactors separate.
4. Handle loading, empty, failure, pending, and success states where relevant.
5. Add meaningful tests for changed behavior or risk; do not test trivial markup solely for coverage.
6. Run `pnpm check`, `pnpm build`, and relevant browser tests. Review the diff.
7. Update affected documentation and the task plan. Report actual checks, limitations, and decisions.

## Non-negotiable conventions

- Use pnpm, the existing lockfile, pinned dependencies, and scripts from `package.json`.
- Keep documentation, code identifiers, comments, commit messages, and UI copy in English.
- TypeScript strict: no explicit `any`, blanket suppression, or unsafe casts that hide a missing contract.
- Routes compose features; shared UI and infrastructure never depend on domain features.
- Import a feature from `@/features/<name>`, not its internals. Use relative imports within a feature.
- Server Components are the default. Put `use client` at the interactive boundary.
- Use shadcn/ui primitives, existing tokens, RHF + Zod forms, and feature-owned SWR hooks.
- Services own API access. Validate untrusted input and responses. Do not fetch in primitive UI components.
- Mutations must report backend failure, prevent duplicate submits, and refresh affected SWR keys.
- Never disguise demo data as an integration. Generated resources are scaffolds until the contract is implemented.
- Authentication follows the real project. Do not invent token storage, roles, sessions, or a fake route guard.
- Authorization is enforced by the backend. Never put secrets in client code, NEXT_PUBLIC variables, logs, prompts, or fixtures.
- Explain dependency and architecture changes. Keep `package.json`, the lockfile, and docs in sync.
- Do not remove checks or weaken lint/type rules merely to pass a task.
- Do not modify generated build output or dependencies. Change source templates when changing generator behavior.

## Context map

- `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`: placement and boundaries.
- `docs/API.md`: real REST integration, errors, and authentication decisions.
- `docs/UI.md`, `docs/TESTING.md`: interaction and verification requirements.
- `docs/WORKFLOW.md`, `docs/AI_WORKFLOW.md`: task, review, and AI SOP.
- `docs/templates/`: specification and task templates, not current product requirements.

## Final report

State what changed and why, the checks run and their actual results, and any unresolved assumptions or limits. Never claim a check passed without running it. The developer owns the change even when AI wrote it.
