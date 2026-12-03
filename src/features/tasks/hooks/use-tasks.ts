'use client'

import useSWR from 'swr'
import useSWRMutation from 'swr/mutation'

import { env } from '@/config/env'

import type { TaskInput } from '../schemas/task.schema'
import { taskService } from '../services/task.service'

export const tasksKey = [
  'tasks',
  env.dataSource,
  env.apiBaseUrl ?? 'local',
] as const

export function useTasks() {
  return useSWR(tasksKey, () => taskService.list())
}

export function useCreateTask() {
  return useSWRMutation(tasksKey, (_key, { arg }: { arg: TaskInput }) =>
    taskService.create(arg),
  )
}

export function useUpdateTask() {
  return useSWRMutation(
    tasksKey,
    (_key, { arg }: { arg: { id: string; input: TaskInput } }) =>
      taskService.update(arg.id, arg.input),
  )
}

export function useDeleteTask() {
  return useSWRMutation(tasksKey, (_key, { arg }: { arg: string }) =>
    taskService.remove(arg),
  )
}
