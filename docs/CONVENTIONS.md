# Coding conventions

## Names and files

- English for identifiers, comments, documentation, commits, and default UI copy.
- `kebab-case` folders/files; `PascalCase` React components/types; `camelCase` functions/values; descriptive `UPPER_SNAKE_CASE` constants only when appropriate.
- Feature files describe responsibilities: `task.schema.ts`, `task.service.ts`, `use-tasks.ts`, `task-form.tsx`.
- Co-locate meaningful unit/component tests as `*.test.ts(x)`. Put cross-page journeys in `tests/e2e`.
- Use named exports for application components. Next.js route conventions use default exports.
- Avoid barrel files for every folder. Feature public indices provide deliberate module boundaries.

## TypeScript

Keep strict settings enabled. Validate external data with Zod instead of asserting it into a type. Infer DTOs from schemas when they share the same contract. Use `unknown` for untrusted values and narrow it before access. Use `import type` for types.

Do not add `any`, `@ts-ignore`, non-null assertions, or casts to bypass a missing data contract. A focused `@ts-expect-error` is acceptable only with an explanation and a demonstrated upstream issue. Prefer explicit unions to combinations of booleans that permit impossible states.

## Imports and layers

Use `@/` for shared code and public features, relative paths within a feature, and no cross-feature deep imports. Group external imports, shared imports, then internal imports. Keep UI primitives and infrastructure free of domain imports.

Keep dependencies one-directional. If two features need the same behavior, first decide whether one exposes an intentional public API or whether a small neutral shared module is justified. Do not solve cycles with additional barrel files.

## Functions and components

Name functions after behavior. Keep domain rules testable outside JSX when useful. Split components when the responsibility becomes difficult to explain or reuse exists. Do not extract a wrapper for every element.

Use semantic HTML, stable record IDs as keys, and event handlers for user actions. Use effects for synchronization with external systems, not for values that can be calculated during rendering. Keep `use client` close to interactivity.

## Formatting and dependencies

Prettier owns formatting and Tailwind class ordering; ESLint owns correctness and boundaries. Avoid embedding Prettier as an ESLint rule. Staged-file checks receive only staged filenames; type checks and full tests run separately.

Before adding a dependency, check whether the installed stack can solve the requirement. Record the need, runtime compatibility, and cost in the PR. Pin the direct version and commit the updated lockfile. Do not mix npm/yarn/bun lockfiles.

For updates, make a focused dependency PR, read relevant release notes, run the full quality checks and browser journeys, and update docs if behavior changes. Use stable supported releases; canary/beta upgrades need an explicit project reason.
