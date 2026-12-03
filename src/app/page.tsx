import {
  BookOpen,
  Braces,
  Check,
  CheckCheck,
  CircleDashed,
  Code2,
  Component,
  Layers3,
  Terminal,
} from 'lucide-react'
import Link from 'next/link'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { site } from '@/config/site'

const stack = [
  {
    title: 'Next.js',
    detail: 'App Router · React · TypeScript',
    icon: Layers3,
    href: site.links.next,
  },
  {
    title: 'shadcn/ui',
    detail: 'Accessible components you own',
    icon: Component,
    href: site.links.shadcn,
  },
  {
    title: 'SWR',
    detail: 'Server state, kept in sync',
    icon: CircleDashed,
    href: site.links.swr,
  },
  {
    title: 'Plop',
    detail: 'Consistent scaffolds, less setup',
    icon: Braces,
    href: site.links.plop,
  },
]

export default function OverviewPage() {
  return (
    <div className="space-y-9">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 text-sm font-medium text-primary">
            THE SAWALA STARTER
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            A good place to build.
          </h1>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground">
            A thoughtful foundation for your first contribution, your next idea,
            and the real project ahead.
          </p>
        </div>
        <Button asChild variant="outline" className="bg-card">
          <Link href="/guide">
            <BookOpen className="size-4" />
            Developer guide
          </Link>
        </Button>
      </div>
      <section
        className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-7 text-white sm:p-9"
        aria-labelledby="welcome-title"
      >
        <div
          className="absolute top-0 right-0 hidden h-full w-2/5 opacity-30 lg:block"
          aria-hidden="true"
          style={{
            backgroundImage:
              'linear-gradient(#444 1px, transparent 1px), linear-gradient(90deg, #444 1px, transparent 1px)',
            backgroundSize: '36px 36px',
            maskImage: 'linear-gradient(to right, transparent, black)',
          }}
        />
        <div className="relative max-w-lg">
          <Badge
            className="mb-5 border-zinc-700 bg-zinc-900 font-normal text-zinc-300"
            variant="outline"
          >
            <Code2 className="mr-1 size-3" />
            From learning to shipping
          </Badge>
          <h2
            id="welcome-title"
            className="text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            Less setup. More making.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-zinc-400">
            The essentials are connected. Explore a working feature, follow the
            conventions, and make it yours.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button
              asChild
              className="bg-[#ef966f] text-zinc-950 hover:bg-[#f2aa89]"
            >
              <Link href="/tasks">
                <CheckCheck className="size-4" />
                Explore the example
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="border-zinc-700 bg-transparent text-zinc-200 hover:bg-zinc-800 hover:text-white"
            >
              <Link href="/guide">Get started</Link>
            </Button>
          </div>
        </div>
      </section>
      <section aria-labelledby="stack-title">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="stack-title" className="text-lg font-semibold tracking-tight">
            A small, capable stack
          </h2>
          <span className="text-xs text-muted-foreground">
            Connected from day one
          </span>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stack.map(({ title, detail, icon: Icon, href }) => (
            <a
              key={title}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-xl border bg-card p-5 transition-shadow hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              <Icon className="mb-5 size-5 text-muted-foreground" />
              <p className="text-base font-semibold group-hover:text-primary">
                {title}
                <span className="sr-only">
                  {' '}
                  documentation (opens in a new tab)
                </span>
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                {detail}
              </p>
            </a>
          ))}
        </div>
      </section>
      <div className="grid gap-5 xl:grid-cols-2">
        <Card className="gap-4 shadow-none">
          <CardHeader>
            <CardTitle className="text-lg">Your first contribution</CardTitle>
            <p className="text-sm text-muted-foreground">
              A repeatable path from a task to a reviewed change.
            </p>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              [
                'Read the project context',
                'Start with README, AGENTS.md, and the feature requirements.',
              ],
              [
                'Make one complete change',
                'Reuse the patterns. Cover the states. Keep the scope small.',
              ],
              [
                'Verify, then open a PR',
                'Run the checks and give your reviewer the evidence.',
              ],
            ].map(([title, detail]) => (
              <div key={title} className="flex gap-3">
                <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-secondary">
                  <Check className="size-3.5 text-primary" />
                </span>
                <div>
                  <p className="text-sm font-medium">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {detail}
                  </p>
                </div>
              </div>
            ))}
            <Link
              href="/guide"
              className="inline-block pt-1 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Read the development workflow
            </Link>
          </CardContent>
        </Card>
        <Card className="gap-4 shadow-none">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Terminal className="size-4" />
              Keep these close
            </CardTitle>
            <p className="text-sm text-muted-foreground">
              The commands you’ll reach for every day.
            </p>
          </CardHeader>
          <CardContent>
            <div className="divide-y rounded-lg border bg-muted/50 px-4">
              {[
                ['pnpm dev', 'Start building'],
                ['pnpm generate', 'Scaffold a feature'],
                ['pnpm check', 'Verify your changes'],
                ['pnpm build', 'Check the production build'],
              ].map(([command, description]) => (
                <div
                  key={command}
                  className="flex flex-wrap items-center justify-between gap-2 py-3.5"
                >
                  <code className="text-sm">{command}</code>
                  <span className="text-xs text-muted-foreground">
                    {description}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Working with AI? The same workflow applies. Understand the diff
              before you ship it.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
