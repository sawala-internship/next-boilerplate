import type { Metadata } from 'next'

import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata: Metadata = { title: 'Developer guide' }

export default function GuidePage() {
  return (
    <div className="max-w-4xl space-y-7">
      <div>
        <Badge variant="outline" className="mb-4">
          Start here
        </Badge>
        <h1 className="text-3xl font-semibold tracking-tight">
          Build with a shared playbook.
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          A quick map of the project. The full SOP, conventions, API contract,
          and onboarding exercises live in the repository’s docs folder.
        </p>
      </div>
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>Get running</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="overflow-x-auto rounded-lg bg-muted p-5 text-sm leading-8">
            <code>
              {
                'nvm use\npnpm install --frozen-lockfile\ncp .env.example .env.local\npnpm dev'
              }
            </code>
          </pre>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Use the pnpm version pinned in package.json. Demo mode uses browser
            storage and needs no credentials. To connect a backend, follow
            docs/API.md and agree on authentication first.
          </p>
        </CardContent>
      </Card>
      <div className="grid gap-5 sm:grid-cols-2">
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Know where things belong</CardTitle>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto text-sm leading-8 text-muted-foreground">
              <code>
                {
                  'src/\n  app/          routes and composition\n  features/     domain modules\n  components/   shared UI and layouts\n  lib/          infrastructure\n  config/       validated configuration'
                }
              </code>
            </pre>
          </CardContent>
        </Card>
        <Card className="shadow-none">
          <CardHeader>
            <CardTitle>Trace the example</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm leading-relaxed text-muted-foreground">
            <p>
              Open <code className="text-foreground">src/features/tasks</code>.
              The schema defines the contract, the service chooses the data
              source, and SWR hooks connect it to the interface.
            </p>
            <p>
              Feature internals use relative imports. Other features and routes
              use the public <code className="text-foreground">index.ts</code>.
              Shared UI stays independent of business rules.
            </p>
            <p>
              Server Components compose pages. Client Components own the
              interactive parts.
            </p>
          </CardContent>
        </Card>
      </div>
      <Card className="shadow-none">
        <CardHeader>
          <CardTitle>From task to pull request</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="list-inside list-decimal space-y-4 text-base leading-relaxed text-muted-foreground">
            <li>
              Read the task. Write observable acceptance criteria and identify
              unknowns.
            </li>
            <li>
              Inspect the closest existing feature. Generate only what you need.
            </li>
            <li>
              Implement a small, complete change, including failure and empty
              states.
            </li>
            <li>
              Run <code className="text-foreground">pnpm check</code>,{' '}
              <code className="text-foreground">pnpm build</code>, and relevant
              E2E tests.
            </li>
            <li>
              Review every changed line. Explain the behavior and validation in
              your PR.
            </li>
          </ol>
        </CardContent>
      </Card>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Repository reading order: README.md → docs/ONBOARDING.md →
        docs/ARCHITECTURE.md → docs/WORKFLOW.md. AI agents also read AGENTS.md.
        Use docs/templates for a PRD, technical spec, UI spec, and task plan
        when a feature needs them.
      </p>
    </div>
  )
}
