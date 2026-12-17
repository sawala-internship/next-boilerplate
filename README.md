# Sawala Next.js Boilerplate

A focused starting point for Sawala interns contributing to real projects, with or without AI assistance. A working example shows how the conventions fit together; the playbook explains how to repeat them.

## Start here

Use **Node.js 24 LTS** (see `.nvmrc`) and **pnpm 12.3.4**. Node.js 22.16+ on the 22.x line is also supported. Install pnpm using your preferred runtime manager, or `npm install --global pnpm@12.3.4`.

```bash
nvm use
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. The overview introduces the stack, `/tasks` contains a working CRUD example, and `/guide` is an in-app orientation. No backend or credentials are needed for the demo.

The demo stores **sample tasks in browser localStorage**. It is explicitly labeled, is isolated per browser/origin, and is not shared persistence or authentication. Never put real project data in it. See [the API guide](docs/API.md) to connect a separate REST backend.

## Included

| Concern         | Convention                                                                      |
| --------------- | ------------------------------------------------------------------------------- |
| Framework       | Next.js 16 App Router, React 19, Server Components by default                   |
| Language        | TypeScript strict, unchecked indexed access, typed routes                       |
| Interface       | Tailwind CSS 4, official shadcn/ui source, Radix primitives, light/dark theme   |
| Server state    | SWR queries and mutations, bounded safe-read retries, revalidation              |
| Forms/contracts | React Hook Form + Zod, validation at input and API boundaries                   |
| Scaffolding     | Plop component, resource, and feature generators                                |
| Quality         | ESLint flat config, Prettier, Vitest + Testing Library, Playwright              |
| Collaboration   | Husky, staged-file checks, Conventional Commits, PR/issue templates, CI         |
| AI workflow     | One canonical AGENTS.md, plan-first slicing, shadcn/ui and accessibility skills |

Dependencies are pinned and `pnpm-lock.yaml` is committed. Versions and working commands are defined by `package.json`. Database, authentication, global state, and deployment provider are project decisions; introduce them when a real requirement exists.

## Everyday commands

```bash
pnpm generate                            # Interactive component/resource/feature menu
pnpm generate feature product /products  # Schema + service + SWR + read-only UI
pnpm generate resource category /categories
pnpm generate component page-heading server
pnpm generate component search-control client
pnpm check                               # Format, lint, types, tests, generator smoke test
pnpm build                               # Production build
pnpm exec playwright install chromium    # Once per machine
pnpm test:e2e                            # Uses the production build, in demo mode
```

Generated resources are **integration scaffolds**. Replace their example fields with the backend contract and configure the API before using them. Generators do not invent endpoints or authentication. See [generators](docs/GENERATORS.md) and [all commands](docs/COMMANDS.md).

## Project map

```text
src/
  app/                  Routes, page composition, metadata, route states
  features/tasks/       Reference feature: schema → service → SWR → UI
  components/ui/        shadcn/ui primitives owned by this repository
  components/layout/    Application shell and navigation
  components/providers.tsx
  config/               Public environment validation and site configuration
  lib/api/              HTTP client, typed errors, retry policy
  lib/utils.ts          Shared class-name helper
plop-templates/         Generator sources
scripts/               Tooling and generator verification
tests/e2e/             Critical browser journeys
docs/                  Team playbook, plans, and specification templates
.agents/skills/        Procedures that coding agents follow
```

Routes import features through their public `index.ts`. Feature internals use relative imports. Shared infrastructure and UI primitives cannot import features. ESLint enforces these boundaries. Keep business code in a feature until reuse is demonstrated.

## Read in this order

1. [Onboarding](docs/ONBOARDING.md) — setup, first contribution, mentor checkpoints.
2. [Architecture](docs/ARCHITECTURE.md) — boundaries, data flow, state ownership.
3. [Workflow SOP](docs/WORKFLOW.md) — task → implementation → review → handover.
4. [Coding conventions](docs/CONVENTIONS.md) and [UI guidelines](docs/UI.md).
5. [API integration](docs/API.md), [testing](docs/TESTING.md), [AI workflow](docs/AI_WORKFLOW.md).
6. [Project adaptation checklist](docs/PROJECT_SETUP.md) before shipping a real project.

[CONTRIBUTING.md](CONTRIBUTING.md) is the short contribution checklist. [AGENTS.md](AGENTS.md) is the canonical instruction file for coding agents. [docs/templates](docs/templates) contains a PRD, technical spec, UI spec, task plan, and ADR template; copy only what the task needs.

## Before using this for a real project

- Agree on the API contract, auth/session model, permissions, and error mapping with the backend owner.
- Set `NEXT_PUBLIC_DATA_SOURCE=api` and the public API base URL, then rebuild. These variables are embedded at build time.
- Replace the sample task feature and Sawala starter copy with the project requirements.
- Configure project CI branch protection, environment secrets, and the deployment target.
- Run the project setup checklist. Passing demo tests does not verify a real backend or production authorization.

## References

The feature/service and Plop approach was informed by earlier Sawala projects and [Sawala’s Next.js 15 starter](https://github.com/sawala-internship/next-boilerplate/tree/next15-shadcn). The documentation workflow was informed by [the AI agent PRD template](https://github.com/wanfahdiva/nextjs-ai-agent-prd-example-template). This repository keeps a smaller dependency set and makes the conventions executable.

Official documentation: [Next.js](https://nextjs.org/docs), [shadcn/ui](https://ui.shadcn.com/docs), [SWR](https://swr.vercel.app/docs/getting-started), [Plop](https://plopjs.com/documentation/).
