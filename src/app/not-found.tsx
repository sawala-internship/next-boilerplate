import Link from 'next/link'

import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="space-y-4 py-20 text-center">
      <p className="font-mono text-sm text-primary">404</p>
      <h1 className="text-3xl font-semibold tracking-tight">
        This page hasn’t been built
      </h1>
      <p className="text-muted-foreground">
        Let’s get you back to a familiar place.
      </p>
      <Button asChild>
        <Link href="/">Back to overview</Link>
      </Button>
    </div>
  )
}
