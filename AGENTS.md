# Coding agent instructions

This file is the shared contract for human and AI contributions. Read `README.md`, `package.json`, and the relevant docs before editing. Requirements belong in the task/specification; implementation facts belong in code and configuration. Surface disagreements instead of silently inventing requirements.

## Working sequence

1. Understand the acceptance criteria and identify affected files and unknowns.
2. Inspect the closest existing feature and reuse its patterns. For substantial work, write `docs/plan/PLAN-<topic>.md` from `docs/templates/PLAN.md` and wait for approval before editing source.
3. Implement one complete, reviewable change. Keep unrelated refactors separate.
4. Handle loading, empty, failure, pending, and success states where relevant.
5. Add meaningful tests for changed behavior or risk; do not test trivial markup solely for coverage.
6. Run `pnpm check`, `pnpm build`, and relevant browser tests. Review the diff.
7. Update affected documentation, the plan, and `CHANGELOG.md`. Report actual checks, limitations, and decisions.

## Non-negotiable conventions

- Use pnpm, the existing lockfile, pinned dependencies, and scripts from `package.json`.
- Keep documentation, code identifiers, comments, and commit messages in English. UI copy follows the language of the PRD, and is English when no PRD exists.
- TypeScript strict: no explicit `any`, blanket suppression, or unsafe casts that hide a missing contract.
- Routes compose features; shared UI and infrastructure never depend on domain features.
- Import a feature from `@/features/<name>`, not its internals. Use relative imports within a feature.
- Server Components are the default. Put `use client` at the interactive boundary.
- Use shadcn/ui primitives (see "UI components"), existing tokens, RHF + Zod forms, and feature-owned SWR hooks.
- Services own API access. Validate untrusted input and responses. Do not fetch in primitive UI components.
- Mutations must report backend failure, prevent duplicate submits, and refresh affected SWR keys.
- Never disguise demo data as an integration. Generated resources are scaffolds until the contract is implemented.
- Authentication follows the real project. Do not invent token storage, roles, sessions, or a fake route guard.
- Authorization is enforced by the backend. Never put secrets in client code, NEXT_PUBLIC variables, logs, prompts, or fixtures.
- Explain dependency and architecture changes. Keep `package.json`, the lockfile, and docs in sync.
- Do not remove checks or weaken lint/type rules merely to pass a task.
- Do not modify generated build output or dependencies. Change source templates when changing generator behavior.

## UI components

shadcn/ui is the default, not a suggestion. Before writing any interactive or repeated element:

1. Look in `src/components/ui`. If the component is there, use it with its built-in variants.
2. If it is not there but shadcn/ui has it, add it with `pnpm dlx shadcn@4.23.1 add <name>` and review the added source.
3. Write a custom component only when neither exists. Say why in the plan, and build it from the primitives above.

Never hand-write a button, input, dialog, accordion, checkbox, radio group, select, or badge that shadcn/ui already provides. Style through tokens and variants. Use `className` for layout, not to repaint a primitive. A visual change that applies everywhere belongs in the token or the primitive, once.

## Design quality

A design source (Stitch, Figma, or screenshots in `docs/design`) decides the layout. Match it before improving it, and list intentional differences in the plan. When no design covers something, stay plain:

- One accent color, used for brand or state. No gradients, glows, or glass effects the design does not show.
- No decorative icons, emoji, or pill badges above headings. An icon must help someone recognize an action or a status.
- Do not turn every block into a card. Use spacing, type size, and dividers first. Do not nest cards.
- Write specific copy from the PRD. No filler slogans, invented numbers, testimonials, or logos.
- Left-align running text. Keep one clear primary action per view.
- No entrance animation on scroll. Motion only explains a change of state.
- Use realistic data, including long names, empty lists, and sold-out or failed states.

## Context map

- `docs/ARCHITECTURE.md`, `docs/CONVENTIONS.md`: placement and boundaries.
- `docs/API.md`: real REST integration, errors, and authentication decisions.
- `docs/UI.md`, `docs/TESTING.md`: interaction and verification requirements.
- `docs/WORKFLOW.md`, `docs/AI_WORKFLOW.md`: task, review, and AI SOP.
- `docs/PRD.md`, `docs/design/`: product requirements and design references, when the project has them.
- `docs/plan/`: one approved plan per substantial task. `CHANGELOG.md`: what changed and why.
- `.agents/skills/`: step-by-step procedures. Use `design-slicing` to turn a design into a page, `shadcn` for components, and `accessibility-engineering` to audit a finished page.
- `docs/templates/`: specification and task templates, not current product requirements.

## Final report

State what changed and why, the checks run and their actual results, and any unresolved assumptions or limits. Never claim a check passed without running it. The developer owns the change even when AI wrote it.
