import type { Metadata } from 'next'

import { TaskWorkspace } from '@/features/tasks'

export const metadata: Metadata = { title: 'Example feature' }

export default function TasksPage() {
  return <TaskWorkspace />
}
