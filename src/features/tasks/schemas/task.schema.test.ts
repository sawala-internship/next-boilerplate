import { describe, expect, it } from 'vitest'

import { taskInputSchema, taskListResponseSchema } from './task.schema'

const input = {
  title: '  Build a feature  ',
  description: '',
  status: 'todo',
  priority: 'medium',
}

describe('task contract', () => {
  it('normalizes user input', () => {
    expect(taskInputSchema.parse(input).title).toBe('Build a feature')
  })
  it.each([
    { title: '  ' },
    { title: 'x'.repeat(101) },
    { description: 'x'.repeat(501) },
    { status: 'approved' },
    { priority: 'critical' },
  ])('rejects invalid input: %j', (change) => {
    expect(taskInputSchema.safeParse({ ...input, ...change }).success).toBe(
      false,
    )
  })
  it('distinguishes an empty list from a broken response', () => {
    expect(taskListResponseSchema.parse({ data: [] })).toEqual({ data: [] })
    expect(taskListResponseSchema.safeParse({ results: [] }).success).toBe(
      false,
    )
    expect(
      taskListResponseSchema.safeParse({
        data: [{ ...input, id: '1', createdAt: 'not a date' }],
      }).success,
    ).toBe(false)
  })
})
