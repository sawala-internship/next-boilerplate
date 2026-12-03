import { z } from 'zod'

export const taskStatuses = ['todo', 'in-progress', 'done'] as const
export const taskPriorities = ['low', 'medium', 'high'] as const

export const taskInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Use at least 3 characters.')
    .max(100, 'Use at most 100 characters.'),
  description: z.string().trim().max(500, 'Use at most 500 characters.'),
  status: z.enum(taskStatuses),
  priority: z.enum(taskPriorities),
})

export const taskSchema = taskInputSchema.extend({
  id: z.string().min(1),
  createdAt: z.iso.datetime(),
})

export const taskListResponseSchema = z.object({ data: z.array(taskSchema) })
export const taskResponseSchema = z.object({ data: taskSchema })

export type Task = z.infer<typeof taskSchema>
export type TaskInput = z.infer<typeof taskInputSchema>
