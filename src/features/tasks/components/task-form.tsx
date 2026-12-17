'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'
import { Controller, useForm } from 'react-hook-form'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { getErrorMessage } from '@/lib/api'

import { priorityLabels, statusLabels } from '../constants'
import {
  taskInputSchema,
  taskPriorities,
  taskStatuses,
  type Task,
  type TaskInput,
} from '../schemas/task.schema'

type TaskFormProps = {
  task?: Task
  pending: boolean
  onSubmit: (input: TaskInput) => Promise<void>
  onCancel: () => void
}

export function TaskForm({ task, pending, onSubmit, onCancel }: TaskFormProps) {
  const form = useForm<TaskInput>({
    resolver: zodResolver(taskInputSchema),
    defaultValues: task
      ? {
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority,
        }
      : { title: '', description: '', status: 'todo', priority: 'medium' },
  })
  const busy = pending || form.formState.isSubmitting

  async function submit(input: TaskInput) {
    form.clearErrors('root')
    try {
      await onSubmit(input)
    } catch (error) {
      form.setError('root', { message: getErrorMessage(error) })
    }
  }

  return (
    <form onSubmit={form.handleSubmit(submit)} noValidate className="space-y-5">
      <fieldset disabled={busy} className="space-y-5 disabled:opacity-70">
        <div className="space-y-2">
          <Label htmlFor="task-title">
            Title{' '}
            <span aria-hidden="true" className="text-destructive">
              *
            </span>
          </Label>
          <Input
            id="task-title"
            placeholder="What needs to happen?"
            maxLength={100}
            aria-required="true"
            aria-invalid={Boolean(form.formState.errors.title)}
            aria-describedby={
              form.formState.errors.title ? 'task-title-error' : undefined
            }
            {...form.register('title')}
          />
          {form.formState.errors.title && (
            <p
              id="task-title-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {form.formState.errors.title.message}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="task-description">Description</Label>
          <Textarea
            id="task-description"
            placeholder="Add a little context…"
            maxLength={500}
            className="min-h-24 resize-y"
            aria-invalid={Boolean(form.formState.errors.description)}
            aria-describedby={
              form.formState.errors.description
                ? 'task-description-error'
                : undefined
            }
            {...form.register('description')}
          />
          {form.formState.errors.description && (
            <p
              id="task-description-error"
              role="alert"
              className="text-sm text-destructive"
            >
              {form.formState.errors.description.message}
            </p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="task-status">Status</Label>
            <Controller
              control={form.control}
              name="status"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={busy}
                >
                  <SelectTrigger
                    id="task-status"
                    className="w-full"
                    ref={field.ref}
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {taskStatuses.map((status) => (
                      <SelectItem key={status} value={status}>
                        {statusLabels[status]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="task-priority">Priority</Label>
            <Controller
              control={form.control}
              name="priority"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={field.onChange}
                  disabled={busy}
                >
                  <SelectTrigger
                    id="task-priority"
                    className="w-full"
                    ref={field.ref}
                    onBlur={field.onBlur}
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {taskPriorities.map((priority) => (
                      <SelectItem key={priority} value={priority}>
                        {priorityLabels[priority]}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>
      </fieldset>
      {form.formState.errors.root && (
        <p
          role="alert"
          className="rounded-md border border-current/20 p-3 text-sm text-destructive"
        >
          {form.formState.errors.root.message}
        </p>
      )}
      <div className="flex justify-end gap-2 border-t pt-4">
        <Button
          type="button"
          variant="outline"
          disabled={busy}
          onClick={onCancel}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={busy}>
          {busy && <Loader2 className="size-4 animate-spin" />}
          {task ? 'Save changes' : 'Create task'}
        </Button>
      </div>
    </form>
  )
}
