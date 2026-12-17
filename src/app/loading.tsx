import { Skeleton } from '@/components/ui/skeleton'

export default function Loading() {
  return (
    <div className="space-y-6" role="status" aria-label="Loading page">
      <Skeleton className="h-10 w-64" />
      <Skeleton className="h-52 w-full" />
      <span className="sr-only">Loading page…</span>
    </div>
  )
}
