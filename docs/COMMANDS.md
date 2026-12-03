# Command reference

Run from the repository root using the pnpm version in `package.json`.

| Command                          | Behavior                                                                        |
| -------------------------------- | ------------------------------------------------------------------------------- |
| `pnpm install --frozen-lockfile` | Reproduce the committed dependency graph; installs Git hooks when `.git` exists |
| `pnpm dev`                       | Development server, usually http://localhost:3000                               |
| `pnpm build`                     | Production compilation and route validation                                     |
| `pnpm start`                     | Serve the existing production build                                             |
| `pnpm lint`                      | ESLint, zero warnings allowed                                                   |
| `pnpm lint:fix`                  | Apply available ESLint fixes                                                    |
| `pnpm typecheck`                 | Generate route types, then run strict TypeScript                                |
| `pnpm format`                    | Format supported source and documentation                                       |
| `pnpm format:check`              | Check formatting without changes                                                |
| `pnpm test`                      | Run unit/component tests once                                                   |
| `pnpm test:watch`                | Watch unit/component tests                                                      |
| `pnpm test:coverage`             | Run tests with a V8 coverage report                                             |
| `pnpm test:generators`           | Generate temporary scaffolds and verify them                                    |
| `pnpm test:e2e`                  | Run Chromium journeys against a production build on port 3100                   |
| `pnpm test:e2e:ui`               | Open Playwright's test UI                                                       |
| `pnpm generate`                  | Open the Plop generator menu                                                    |
| `pnpm check`                     | Format check → lint → types → tests → generator verification                    |
| `pnpm prepare`                   | Install Husky hooks in a Git checkout                                           |

`pnpm check` does not build or run browser tests. Run those explicitly. For the included browser suite, use the default demo configuration when building. API-mode E2E requires project-specific fixtures/accounts and journeys.

Next.js 16 uses the standalone ESLint CLI. There is no `next lint` command here. Typed-route definitions are generated before TypeScript, so a clean checkout can run `pnpm typecheck` without starting the dev server.

After adding shadcn/ui source or Plop output, run `pnpm format`, inspect the generated files, and verify the relevant behavior. Dependency changes must include the lockfile.
