# Intern onboarding

## Outcome

You can trace a requirement through the code, implement a small change, verify it, and explain it to a reviewer. AI assistance is optional; ownership of the result is not.

## First session

1. Read the root README and install the pinned runtime/package manager.
2. Run `pnpm install --frozen-lockfile`, copy `.env.example` to `.env.local`, and start `pnpm dev`.
3. Open `/`, `/tasks`, and `/guide`. Create, edit, filter, and delete a demo task. Reload to see browser persistence.
4. Run `pnpm check` and `pnpm build`. Install Chromium with `pnpm exec playwright install chromium`, then run `pnpm test:e2e`.
5. Read `src/features/tasks` in this order: schema → service → demo repository → hooks → components → public index → route.
6. Read the architecture and workflow SOP before changing code.

The starter works without Git. Team collaboration requires a Git repository, a remote, and the project's branch policy. Once Git exists, run `pnpm prepare` to activate hooks.

## First exercise

With a mentor, choose a small change such as displaying task priority counts. Write acceptance criteria for success, loading, and unavailable data. Locate the appropriate feature module, implement the change, and explain why each file changed. Run the required checks, then open a PR using the supplied template.

Next, generate a resource against an agreed development API. Replace its sample schema with the real contract. Demonstrate a success response, a rejected request, an expired session, and a response contract mismatch. Do not connect to production for onboarding exercises.

## Mentor checkpoints

| Checkpoint                    | Intern demonstrates                                                                |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| Before implementation         | User outcome, acceptance criteria, affected module, known unknowns                 |
| Before first PR               | Data flow, component boundary, failure behavior, validation evidence               |
| Before real-project ownership | API/auth contract, permissions, environment separation, review and handover habits |

Ask about missing requirements, destructive operations, and auth/permission assumptions early. For routine implementation decisions, use the existing patterns and record your reasoning in the PR.

## Common setup issues

- **Wrong runtime:** run `node --version`, `pnpm --version`, and `nvm use`. Follow `package.json` engines.
- **Environment changes seem ignored:** restart development; rebuild production. `NEXT_PUBLIC_*` values are embedded during build.
- **Demo data is corrupt:** clear this site's localStorage in browser devtools. This removes only demo records for that origin.
- **API returns 401/403:** check the agreed session/permission integration. Never fix access errors by removing authorization checks.
- **Hooks do not run:** check for `.git`, run `pnpm prepare`, and confirm the hook is executable. CI must still pass.
- **Port is busy:** use the URL printed by Next.js or `pnpm dev --port 3001`. E2E uses its own port, 3100.
