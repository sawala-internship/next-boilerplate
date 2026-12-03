'use client'

import {
  BookOpen,
  Boxes,
  CheckCheck,
  ChevronRight,
  Code2,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  Sprout,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { env } from '@/config/env'
import { cn } from '@/lib/utils'

import { ThemeToggle } from './theme-toggle'

const navigation = [
  { href: '/', label: 'Overview', icon: LayoutDashboard },
  { href: '/tasks', label: 'Example feature', icon: CheckCheck },
  { href: '/guide', label: 'Developer guide', icon: BookOpen },
] as const

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  return (
    <div className="flex h-full flex-col bg-zinc-950 p-5 text-zinc-300">
      <Link
        href="/"
        className="mb-9 flex items-center gap-3 px-2 pt-3 text-white"
        onClick={onNavigate}
        aria-label="Sawala Starter overview"
      >
        <div className="flex size-9 items-center justify-center rounded-lg bg-[#c04722]">
          <Boxes className="size-5" />
        </div>
        <span className="text-xl font-semibold tracking-tight">
          sawala<span className="text-[#ef966f]">.</span>
          <span className="ml-2 text-sm font-normal text-zinc-400">
            starter
          </span>
        </span>
      </Link>
      <div className="mb-7 flex items-center gap-3 rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-3">
        <div className="flex size-8 items-center justify-center rounded-md border border-zinc-700 text-sm font-medium">
          S
        </div>
        <div>
          <p className="text-sm font-medium text-zinc-100">
            Internship workspace
          </p>
          <p className="mt-0.5 text-xs text-zinc-400">Learn. Build. Ship.</p>
        </div>
      </div>
      <p className="mb-3 px-3 text-xs font-medium tracking-wider text-zinc-500 uppercase">
        Workspace
      </p>
      <nav aria-label="Main navigation" className="space-y-1">
        {navigation.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            aria-current={pathname === href ? 'page' : undefined}
            className={cn(
              'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm transition-colors hover:bg-zinc-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400',
              pathname === href && 'bg-zinc-800/80 text-white',
            )}
          >
            <Icon
              className={cn(
                'size-4',
                pathname === href ? 'text-[#ef966f]' : 'text-zinc-500',
              )}
            />
            {label}
          </Link>
        ))}
      </nav>
      <div className="mt-auto pt-12">
        <div className="rounded-lg border border-zinc-800 p-4">
          <Sprout className="mb-3 size-5 text-[#ef966f]" />
          <p className="text-sm font-medium text-white">
            Small steps. Real projects.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            Good habits are part of the stack. Start with the developer guide.
          </p>
          <Link
            href="/guide"
            onClick={onNavigate}
            className="mt-4 inline-block text-sm font-medium text-[#ef966f] underline-offset-4 hover:underline"
          >
            Read the guide
          </Link>
        </div>
        <div className="mt-5 flex items-center gap-2 px-2 text-xs text-zinc-500">
          <Code2 className="size-3.5" />
          Sawala engineering · v1.0
        </div>
      </div>
    </div>
  )
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const currentPage =
    navigation.find((item) => item.href === pathname)?.label ?? 'Workspace'

  return (
    <div className="min-h-svh">
      <a
        href="#main-content"
        className="fixed top-2 left-2 z-50 -translate-y-24 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:translate-y-0"
      >
        Skip to content
      </a>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 md:block">
        <SidebarContent />
      </aside>
      <div className="md:pl-64">
        <header className="flex h-18 items-center justify-between gap-3 border-b bg-card px-5 sm:px-9">
          <div className="flex items-center gap-3 text-sm">
            <Dialog open={mobileOpen} onOpenChange={setMobileOpen}>
              <DialogTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation"
                >
                  <Menu className="size-5" />
                </Button>
              </DialogTrigger>
              <DialogContent
                className="fixed top-0 left-0 h-svh w-72 max-w-[85vw] translate-x-0 translate-y-0 gap-0 rounded-none border-0 p-0"
                showCloseButton={false}
              >
                <DialogTitle className="sr-only">
                  Workspace navigation
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Navigate between the overview, example feature, and developer
                  guide.
                </DialogDescription>
                <div className="absolute top-3 right-3 z-10">
                  <Button
                    size="icon"
                    variant="ghost"
                    className="text-zinc-300 hover:bg-zinc-800 hover:text-white"
                    aria-label="Close navigation"
                    onClick={() => setMobileOpen(false)}
                  >
                    <PanelLeftClose className="size-4" />
                  </Button>
                </div>
                <SidebarContent onNavigate={() => setMobileOpen(false)} />
              </DialogContent>
            </Dialog>
            <span className="hidden text-muted-foreground sm:inline">
              Workspace
            </span>
            <ChevronRight className="hidden size-3.5 text-muted-foreground sm:inline" />
            <span className="font-medium">{currentPage}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden rounded-md border px-2.5 py-1 font-mono text-xs text-muted-foreground sm:inline">
              {env.dataSource === 'demo' ? 'DEMO / LOCAL DATA' : 'REST API'}
            </span>
            <ThemeToggle />
            <div
              className="flex size-8 items-center justify-center rounded-full border bg-secondary text-xs font-semibold"
              aria-label="Sawala workspace"
            >
              SW
            </div>
          </div>
        </header>
        <main
          id="main-content"
          className="mx-auto max-w-7xl px-5 py-9 sm:px-9 lg:py-11"
        >
          {children}
        </main>
        <footer className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-7 text-xs text-muted-foreground sm:px-9">
          <span>Built with care, for the next generation of builders.</span>
          <span>Sawala Internship</span>
        </footer>
      </div>
    </div>
  )
}
