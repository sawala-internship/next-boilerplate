'use client'

import {
  AlertCircle,
  CheckCheck,
  Circle,
  CircleDashed,
  ClipboardList,
  Loader2,
  Pencil,
  Plus,
  Search,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { env } from '@/config/env'
import { getErrorMessage } from '@/lib/api'
import { cn } from '@/lib/utils'

import { priorityLabels, statusLabels } from '../constants'
import {
  useCreateTask,
  useDeleteTask,
  useTasks,
  useUpdateTask,
} from '../hooks/use-tasks'
import { taskStatuses, type Task, type TaskInput } from '../schemas/task.schema'
import { TaskForm } from './task-form'

type Editor = { mode: 'create' } | { mode: 'edit'; task: Task }

export function TaskWorkspace() {
  const { data: tasks, error, isLoading, isValidating, mutate } = useTasks()
  const create = useCreateTask()
  const update = useUpdateTask()
  const remove = useDeleteTask()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('all')
  const [editor, setEditor] = useState<Editor | null>(null)
  const [deleteTarget, setDeleteTarget] = useState<Task | null>(null)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  const pending = create.isMutating || update.isMutating
  const filtered =
    tasks?.filter(
      (task) =>
        (status === 'all' || task.status === status) &&
        `${task.title} ${task.description}`
          .toLowerCase()
          .includes(search.trim().toLowerCase()),
    ) ?? []

  async function saveTask(input: TaskInput) {
    if (editor?.mode === 'edit') {
      await update.trigger({ id: editor.task.id, input })
      toast.success('Task updated')
    } else {
      await create.trigger(input)
      toast.success('Task created')
    }
    setEditor(null)
  }

  async function deleteTask() {
    if (!deleteTarget || remove.isMutating) return
    setDeleteError(null)
    try {
      await remove.trigger(deleteTarget.id)
      setDeleteTarget(null)
      toast.success('Task deleted')
    } catch (error) {
      setDeleteError(getErrorMessage(error))
    }
  }

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <p className="mb-2 text-sm font-medium text-primary">
            THE EXAMPLE FEATURE
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">
            A little practice. A real pattern.
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            A working task list to explore forms, data fetching, and a complete
            feature from end to end.
          </p>
        </div>
        <Button onClick={() => setEditor({ mode: 'create' })}>
          <Plus className="size-4" />
          New task
        </Button>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          { label: 'Total tasks', value: tasks?.length, icon: ClipboardList },
          {
            label: 'In progress',
            value: tasks?.filter((task) => task.status === 'in-progress')
              .length,
            icon: CircleDashed,
          },
          {
            label: 'Completed',
            value: tasks?.filter((task) => task.status === 'done').length,
            icon: CheckCheck,
          },
        ].map(({ label, value, icon: Icon }) => (
          <div
            key={label}
            className="flex items-center justify-between rounded-xl border bg-card p-5"
          >
            <div>
              <p className="text-sm text-muted-foreground">{label}</p>
              {value === undefined && error ? (
                <p
                  className="mt-2 text-3xl font-semibold tracking-tight"
                  aria-label={`${label} unavailable`}
                >
                  —
                </p>
              ) : value === undefined ? (
                <Skeleton className="mt-2 h-8 w-12" />
              ) : (
                <p className="mt-2 text-3xl font-semibold tracking-tight">
                  {value}
                </p>
              )}
            </div>
            <div className="rounded-lg bg-secondary p-3">
              <Icon className="size-5 text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
      {env.dataSource === 'demo' && (
        <div className="flex gap-3 rounded-lg border bg-accent/50 px-4 py-3 text-sm leading-relaxed text-accent-foreground">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <p>
            <strong className="font-medium">You’re in demo mode.</strong>{' '}
            Changes stay in this browser. Connect your project’s REST API when
            you’re ready.
          </p>
        </div>
      )}
      {error && (
        <div
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-current/20 p-4 text-destructive"
          role="alert"
        >
          <p className="text-sm">
            {getErrorMessage(error)}
            {tasks && ' Showing the last available data.'}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => void mutate()}
            disabled={isValidating}
          >
            Try again
          </Button>
        </div>
      )}
      <section
        className="overflow-hidden rounded-xl border bg-card"
        aria-labelledby="tasks-title"
        aria-busy={isLoading}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b p-5">
          <div className="flex items-center gap-2">
            <h2 id="tasks-title" className="text-base font-semibold">
              Your tasks
            </h2>
            {isValidating && !isLoading && (
              <Loader2
                className="size-3.5 animate-spin text-muted-foreground"
                aria-label="Refreshing tasks"
              />
            )}
          </div>
          <div className="flex w-full flex-wrap gap-3 sm:w-auto">
            <div className="relative min-w-40 flex-1">
              <Search className="absolute top-2.5 left-3 size-4 text-muted-foreground" />
              <Input
                aria-label="Search tasks"
                placeholder="Search tasks…"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="pl-9 sm:w-56"
              />
            </div>
            <Select value={status} onValueChange={setStatus}>
              <SelectTrigger aria-label="Filter by status" className="min-w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                {taskStatuses.map((item) => (
                  <SelectItem key={item} value={item}>
                    {statusLabels[item]}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        {isLoading ? (
          <div className="space-y-4 p-5" role="status">
            <span className="sr-only">Loading tasks…</span>
            {[1, 2, 3].map((id) => (
              <Skeleton key={id} className="h-16 w-full" />
            ))}
          </div>
        ) : tasks && filtered.length > 0 ? (
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableHead className="pl-5">Task</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Priority</TableHead>
                <TableHead className="pr-5 text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((task) => (
                <TableRow key={task.id}>
                  <TableCell className="max-w-md min-w-56 py-5 pl-5 whitespace-normal">
                    <p className="text-sm font-medium break-words">
                      {task.title}
                    </p>
                    {task.description && (
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed break-words text-muted-foreground">
                        {task.description}
                      </p>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        'gap-1.5 font-normal whitespace-nowrap',
                        task.status === 'done' &&
                          'border-emerald-600/25 bg-emerald-600/5 text-emerald-700 dark:text-emerald-400',
                        task.status === 'in-progress' &&
                          'border-blue-600/25 bg-blue-600/5 text-blue-700 dark:text-blue-400',
                      )}
                    >
                      <Circle
                        className={cn(
                          'size-2.5',
                          task.status === 'done' && 'fill-current',
                        )}
                      />
                      {statusLabels[task.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <span
                      className={cn(
                        'text-sm text-muted-foreground',
                        task.priority === 'high' && 'font-medium text-primary',
                      )}
                    >
                      {priorityLabels[task.priority]}
                    </span>
                  </TableCell>
                  <TableCell className="pr-5 text-right">
                    <div className="flex justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Edit ${task.title}`}
                        onClick={() => setEditor({ mode: 'edit', task })}
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Delete ${task.title}`}
                        onClick={() => {
                          setDeleteTarget(task)
                          setDeleteError(null)
                        }}
                      >
                        <Trash2 className="size-3.5 text-muted-foreground" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        ) : tasks ? (
          <div className="flex flex-col items-center px-5 py-16 text-center">
            <ClipboardList className="mb-4 size-8 text-muted-foreground" />
            <h3 className="text-lg font-medium">
              {tasks.length === 0 ? 'A fresh start' : 'No matching tasks'}
            </h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {tasks.length === 0
                ? 'Create your first task and give your next step a home.'
                : 'Try another search or clear the filters to see your tasks.'}
            </p>
            <Button
              variant="outline"
              className="mt-5"
              onClick={() => {
                if (tasks.length === 0) setEditor({ mode: 'create' })
                else {
                  setSearch('')
                  setStatus('all')
                }
              }}
            >
              {tasks.length === 0 ? 'Create a task' : 'Clear filters'}
            </Button>
          </div>
        ) : null}
        <div
          className="border-t px-5 py-3.5 text-xs text-muted-foreground"
          aria-live="polite"
        >
          {tasks
            ? `${filtered.length} of ${tasks.length} tasks`
            : error
              ? 'Task data unavailable'
              : 'Waiting for task data'}
          <span className="ml-2">
            ·{' '}
            {env.dataSource === 'demo'
              ? 'Saved in your browser'
              : 'Connected to REST API'}
          </span>
        </div>
      </section>
      <p className="text-sm leading-relaxed text-muted-foreground">
        Follow the implementation in{' '}
        <code className="text-foreground">src/features/tasks</code>. Schema →
        service → SWR hook → component.
      </p>
      <Dialog
        open={editor !== null}
        onOpenChange={(open) => {
          if (!open && !pending) setEditor(null)
        }}
      >
        <DialogContent className="max-h-[90svh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editor?.mode === 'edit' ? 'Edit task' : 'Create a task'}
            </DialogTitle>
            <DialogDescription>
              {env.dataSource === 'demo'
                ? 'Changes are saved in this browser’s demo workspace.'
                : 'Changes are saved through your project API.'}
            </DialogDescription>
          </DialogHeader>
          {editor && (
            <TaskForm
              key={editor.mode === 'edit' ? editor.task.id : 'new'}
              task={editor.mode === 'edit' ? editor.task : undefined}
              pending={pending}
              onSubmit={saveTask}
              onCancel={() => setEditor(null)}
            />
          )}
        </DialogContent>
      </Dialog>
      <AlertDialog
        open={deleteTarget !== null}
        onOpenChange={(open) => {
          if (!open && !remove.isMutating) setDeleteTarget(null)
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this task?</AlertDialogTitle>
            <AlertDialogDescription>
              “{deleteTarget?.title}” will be permanently removed from{' '}
              {env.dataSource === 'demo'
                ? 'this browser’s demo workspace'
                : 'your project'}
              . This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {deleteError && (
            <p role="alert" className="text-sm text-destructive">
              {deleteError}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel disabled={remove.isMutating}>
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              disabled={remove.isMutating}
              onClick={(event) => {
                event.preventDefault()
                void deleteTask()
              }}
            >
              {remove.isMutating && <Loader2 className="size-4 animate-spin" />}
              Delete task
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
