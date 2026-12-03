import { z } from 'zod'

import { env } from '@/config/env'
import { api } from '@/lib/api'

import {
  taskInputSchema,
  taskListResponseSchema,
  taskResponseSchema,
  type TaskInput,
} from '../schemas/task.schema'
import { demoTaskRepository } from './demo-task.repository'

function getApi() {
  if (!api)
    throw new Error('Configure NEXT_PUBLIC_API_BASE_URL before using API mode.')
  return api
}

export const taskService = {
  async list() {
    if (env.dataSource === 'demo') return demoTaskRepository.list()
    const result = await getApi().request('/tasks', taskListResponseSchema)
    return result.data
  },
  async create(input: TaskInput) {
    const body = taskInputSchema.parse(input)
    if (env.dataSource === 'demo') return demoTaskRepository.create(body)
    const result = await getApi().request('/tasks', taskResponseSchema, {
      method: 'POST',
      body,
    })
    return result.data
  },
  async update(id: string, input: TaskInput) {
    const body = taskInputSchema.parse(input)
    if (env.dataSource === 'demo') return demoTaskRepository.update(id, body)
    const result = await getApi().request(
      `/tasks/${encodeURIComponent(id)}`,
      taskResponseSchema,
      { method: 'PATCH', body },
    )
    return result.data
  },
  async remove(id: string) {
    if (env.dataSource === 'demo') return demoTaskRepository.remove(id)
    await getApi().request(`/tasks/${encodeURIComponent(id)}`, z.undefined(), {
      method: 'DELETE',
    })
  },
}
