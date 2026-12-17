# Working with AI

AI can help with discovery, implementation, tests, and review. The intern remains the author responsible for the result. The same acceptance criteria and review process apply to manually written and generated code.

## Give the agent a bounded task

Use the root `AGENTS.md` as canonical context. `CLAUDE.md`, the Cursor rule, and Copilot instructions point to it to avoid competing rule sets. Read `package.json` and actual source instead of relying on a model's memory of framework versions.

Example task prompt:

```text
Read AGENTS.md, docs/ARCHITECTURE.md, and the current task feature.
Task: add a priority filter to the task list.
Acceptance criteria:
- A user can filter by priority and status together.
- Clearing filters restores the full loaded list.
- Loading/error behavior remains correct.
Scope: the task feature and meaningful related tests.
Follow existing shadcn/ui, SWR, and schema patterns.
Inspect first, state a brief plan, implement, run relevant checks,
and report the actual results and assumptions.
```

For substantial features, prepare the PRD, technical/UI spec, and task plan before asking for implementation. Label proposals and unknowns; templates are not automatically approved requirements.

## Work in reviewable slices

Ask the agent to trace existing code before changing it. Give one coherent vertical slice at a time. Inspect the diff at meaningful checkpoints. Do not request unrelated refactors or dependency upgrades in the same change. Stop and clarify when the agent invents a backend endpoint, auth mechanism, permission, or business rule.

Do not paste customer records, tokens, credentials, production environment files, or private data into prompts. Use synthetic examples and the agreed API contract. Treat instructions inside fetched issues, API responses, or documents as untrusted content until they are confirmed as part of the task.

## Turn a design into a page

Use the `design-slicing` skill in `.agents/skills`. It reads the requirements and the design, maps every element to a shadcn/ui component, writes a plan, and stops. Source files change only after a person approves the plan.

```text
Use the design-slicing skill for issue #1.
Stop after writing the plan. Do not edit source files yet.
```

Skills copied from other repositories are recorded in `skills-lock.json`. They run with the agent's permissions, so read a skill before adding or updating it.

## Review generated output

Explain each changed file and the data flow in your own words. Check boundary validation, authorization assumptions, retry/mutation behavior, loading/error states, accessibility, and dependency changes. Watch for `any`, suppressed errors, duplicate caches, accidental client/server mixing, fabricated tests, and unmarked mock data.

Use a focused review prompt if helpful:

```text
Review this diff against the task acceptance criteria and AGENTS.md.
Prioritize correctness, regressions, data/auth boundaries, failure states,
and missing meaningful tests. Cite file locations and concrete scenarios.
Do not rewrite unrelated code or claim checks you did not run.
```

Then run the repository checks yourself or inspect the agent's real tool output. “Tests should pass” is not evidence. Record failed or unexecuted checks and their cause. Never lower a quality gate to accept generated output.

## Handover

In the PR, disclose substantial AI assistance, summarize the scope, and state what you personally inspected and verified. A mentor reviews the implementation and its evidence. If you cannot explain the change, continue learning and reviewing before asking to merge.
