import { z } from 'zod'

import {
  taskInputSchema,
  taskSchema,
  type TaskInput,
  type Task,
} from '../schemas/task.schema'

export const DEMO_STORAGE_KEY = 'sawala-starter:tasks:v1'

const initialTasks: Task[] = [
  {
    id: 'task-1',
    title: 'Get to know the codebase',
    description:
      'Read the architecture guide and trace a feature from service to UI.',
    status: 'done',
    priority: 'high',
    createdAt: '2026-01-12T09:00:00.000Z',
  },
  {
    id: 'task-2',
    title: 'Build your first feature',
    description:
      'Start with acceptance criteria, then generate a feature scaffold with Plop.',
    status: 'in-progress',
    priority: 'high',
    createdAt: '2026-01-13T09:00:00.000Z',
  },
  {
    id: 'task-3',
    title: 'Connect the project API',
    description:
      'Agree on the API contract and auth strategy with your project mentor.',
    status: 'todo',
    priority: 'medium',
    createdAt: '2026-01-14T09:00:00.000Z',
  },
  {
    id: 'task-4',
    title: 'Open a small, reviewable PR',
    description:
      'Include the acceptance criteria, screenshots, and checks you actually ran.',
    status: 'todo',
    priority: 'low',
    createdAt: '2026-01-15T09:00:00.000Z',
  },
]

function read(): Task[] {
  const stored = localStorage.getItem(DEMO_STORAGE_KEY)
  if (stored === null) {
    write(initialTasks)
    return structuredClone(initialTasks)
  }
  try {
    return z.array(taskSchema).parse(JSON.parse(stored))
  } catch {
    throw new Error(
      'Demo data could not be read. Clear this site’s browser storage to reset it.',
    )
  }
}

function write(tasks: Task[]) {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(tasks))
}

const pause = () => new Promise<void>((resolve) => setTimeout(resolve, 150))

// A browser-only teaching adapter, never a backend or an authentication mechanism.
export const demoTaskRepository = {
  async list() {
    await pause()
    return read()
  },
  async create(input: TaskInput) {
    await pause()
    const task: Task = {
      ...taskInputSchema.parse(input),
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    }
    write([task, ...read()])
    return task
  },
  async update(id: string, input: TaskInput) {
    await pause()
    const tasks = read()
    const existing = tasks.find((task) => task.id === id)
    if (!existing)
      throw new Error('This task no longer exists. Refresh the list.')
    const updated = { ...existing, ...taskInputSchema.parse(input) }
    write(tasks.map((task) => (task.id === id ? updated : task)))
    return updated
  },
  async remove(id: string) {
    await pause()
    const tasks = read()
    if (!tasks.some((task) => task.id === id))
      throw new Error('This task no longer exists. Refresh the list.')
    write(tasks.filter((task) => task.id !== id))
  },
}
