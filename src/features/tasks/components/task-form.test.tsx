import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { TaskForm } from './task-form'

describe('task form behavior', () => {
  it('blocks invalid input and associates an accessible field error', async () => {
    const onSubmit = vi.fn()
    render(<TaskForm pending={false} onSubmit={onSubmit} onCancel={vi.fn()} />)
    await userEvent.click(screen.getByRole('button', { name: 'Create task' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Use at least 3 characters.',
    )
    expect(screen.getByLabelText(/Title/)).toHaveAttribute(
      'aria-invalid',
      'true',
    )
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('keeps values and displays a failed save', async () => {
    const onSubmit = vi
      .fn()
      .mockRejectedValue(new Error('The service is unavailable.'))
    render(<TaskForm pending={false} onSubmit={onSubmit} onCancel={vi.fn()} />)
    await userEvent.type(screen.getByLabelText(/Title/), 'Keep my input')
    await userEvent.click(screen.getByRole('button', { name: 'Create task' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(
      'The service is unavailable.',
    )
    expect(screen.getByLabelText(/Title/)).toHaveValue('Keep my input')
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Create task' })).toBeEnabled(),
    )
  })

  it('prevents repeated submission while the first save is pending', async () => {
    let finish: () => void = () => {}
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve
        }),
    )
    render(<TaskForm pending={false} onSubmit={onSubmit} onCancel={vi.fn()} />)
    await userEvent.type(screen.getByLabelText(/Title/), 'Submit once')
    await userEvent.click(screen.getByRole('button', { name: 'Create task' }))
    await userEvent.click(screen.getByRole('button', { name: 'Create task' }))
    expect(onSubmit).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Cancel' })).toBeDisabled()
    finish()
    await waitFor(() =>
      expect(screen.getByRole('button', { name: 'Create task' })).toBeEnabled(),
    )
  })
})
