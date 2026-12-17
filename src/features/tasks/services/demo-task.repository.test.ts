import { beforeEach, describe, expect, it } from 'vitest'

import { DEMO_STORAGE_KEY, demoTaskRepository } from './demo-task.repository'

const input = {
  title: 'A new task',
  description: 'Test context',
  status: 'todo',
  priority: 'medium',
} as const

beforeEach(() => localStorage.clear())

describe('explicit browser demo repository', () => {
  it('seeds once and preserves a deliberately empty collection', async () => {
    expect((await demoTaskRepository.list()).length).toBeGreaterThan(0)
    localStorage.setItem(DEMO_STORAGE_KEY, '[]')
    expect(await demoTaskRepository.list()).toEqual([])
  })

  it('persists create, update, and delete with stable IDs', async () => {
    const created = await demoTaskRepository.create(input)
    expect(
      (await demoTaskRepository.list()).some((task) => task.id === created.id),
    ).toBe(true)
    const updated = await demoTaskRepository.update(created.id, {
      ...input,
      title: 'Updated title',
      status: 'done',
    })
    expect(updated.id).toBe(created.id)
    expect(
      (await demoTaskRepository.list()).find((task) => task.id === created.id)
        ?.status,
    ).toBe('done')
    await demoTaskRepository.remove(created.id)
    expect(
      (await demoTaskRepository.list()).some((task) => task.id === created.id),
    ).toBe(false)
  })

  it('does not silently overwrite corrupt demo data', async () => {
    localStorage.setItem(DEMO_STORAGE_KEY, 'broken')
    await expect(demoTaskRepository.list()).rejects.toThrow(
      'Demo data could not be read',
    )
    expect(localStorage.getItem(DEMO_STORAGE_KEY)).toBe('broken')
  })

  it('rejects writes to a missing record', async () => {
    await expect(demoTaskRepository.update('missing', input)).rejects.toThrow(
      'no longer exists',
    )
    await expect(demoTaskRepository.remove('missing')).rejects.toThrow(
      'no longer exists',
    )
  })
})
