# Verification strategy

## Required commands

```bash
pnpm check
pnpm build
pnpm exec playwright install chromium # once per machine
pnpm test:e2e
```

`pnpm check` runs formatting, lint, route-aware type checking, unit/component tests, and generator smoke tests. Build is a separate explicit step. E2E launches the already built production server at `127.0.0.1:3100`; it never reuses an arbitrary running development server. The included browser suite expects a **demo-mode production build**, and isolates localStorage with a fresh browser context per test.

## Choose the appropriate test

| Test                 | Use it for                                             | Example                                                   |
| -------------------- | ------------------------------------------------------ | --------------------------------------------------------- |
| Unit                 | Validation, transformations, contracts, retry policies | Reject malformed API JSON and do not retry 401            |
| Component            | User-visible interactions and form behavior            | Keep values after a failed save                           |
| Browser              | Critical integrated user journeys                      | Create → reload → edit → cancel delete → delete           |
| Real API integration | Agreed development backend/auth behavior               | Permissions and server validation with test accounts      |
| Generator smoke      | Tooling outputs and non-overwrite behavior             | Generated feature compiles against installed dependencies |

Prefer observable behavior to implementation details. Query controls by role/name or label. Do not add snapshot tests for every primitive, mock the function under test, or invent coverage percentages to imply correctness. Add a regression test for a reproduced bug where it meaningfully protects behavior.

The API client tests stub `fetch` to verify the transport boundary. Demo repository tests verify browser storage semantics. Neither establishes a live backend, CORS configuration, authentication, or server authorization. Add those tests when connecting the real project.

## Useful scripts

- `pnpm test:watch`: focused Vitest feedback while editing.
- `pnpm test:coverage`: a report for API transport and task schemas/services; interpret gaps, not only percentages.
- `pnpm test:e2e:ui`: interactive Playwright inspection after a production build.
- `pnpm test:generators`: temporary scaffolds and TypeScript compilation.

## CI and local hooks

GitHub Actions runs on pull requests and pushes to `main`, using the pinned pnpm version, Node.js 24, a frozen install, `pnpm check`, a demo-mode build, and Chromium journeys. Failure traces/reports are uploaded. CI also checks PR titles against Conventional Commits. Fork PRs do not receive secrets; CI uses no backend credentials.

Husky runs staged formatting/lint before a commit, commitlint for the message, and types/unit/component tests before push. Only staged filenames are passed to staged checks. CI is the required shared gate; a bypassed or uninstalled hook does not waive checks.

Branch protection must be configured in the target repository. Require the `quality` and `pr-title` jobs and the team's reviewer approval. The starter cannot configure repository protection before it has a remote.

## Manual review

Check at least desktop and mobile, both themes, keyboard focus and navigation, form labels/errors, dialog dismissal, slow/unavailable data, and long content. Record verification limits honestly. Review the real API/auth journeys before release, even when all demo checks pass.
