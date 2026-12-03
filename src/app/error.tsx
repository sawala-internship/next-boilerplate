'use client'

import { Button } from '@/components/ui/button'

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <div className="mx-auto max-w-lg space-y-4 py-20 text-center" role="alert">
      <h1 className="text-3xl font-semibold tracking-tight">
        Something went wrong
      </h1>
      <p className="text-muted-foreground">
        We couldn’t load this page. Try again, or contact your project mentor if
        the problem continues.
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  )
}
