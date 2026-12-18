import type { Task, TaskColor, TaskStatus } from '../types'

/**
 * Task mutations that are shared by the UI and future adapters.
 * These functions are pure so scheduling rules can be verified without a browser.
 */

export interface NewTaskInput {
  id: string
  title: string
  color: TaskColor
  duration: number
  start: string | null
  tags: string[]
  createdAt?: string
}

export function createTask(input: NewTaskInput, now = new Date()): Task {
  return {
    id: input.id,
    title: input.title.trim(),
    color: input.color,
    duration: input.duration,
    start: input.start,
    createdAt: input.createdAt ?? now.toISOString(),
    status: 'todo',
    completedAt: null,
    reminderMinutes: null,
    remindedAt: null,
    endReminder: false,
    endRemindedAt: null,
    tags: [...input.tags],
    deletedAt: null,
  }
}

export function setTaskStatus(task: Task, status: TaskStatus, now = new Date()): Task {
  return {
    ...task,
    status,
    completedAt: status === 'completed' ? now.toISOString() : null,
  }
}

export function scheduleTask(task: Task, start: Date, reopenCompleted = false): Task {
  return {
    ...task,
    start: start.toISOString(),
    remindedAt: null,
    endRemindedAt: null,
    status: reopenCompleted ? 'todo' : task.status,
    completedAt: reopenCompleted ? null : task.completedAt,
  }
}

export function unscheduleTask(task: Task): Task {
  return {
    ...task,
    start: null,
    remindedAt: null,
    endRemindedAt: null,
    status: task.status === 'in-progress' ? 'todo' : task.status,
  }
}

export function moveTaskToDate(task: Task, date: Date): Task {
  if (!task.start) return task
  const oldStart = new Date(task.start)
  const nextStart = new Date(date)
  nextStart.setHours(oldStart.getHours(), oldStart.getMinutes(), 0, 0)
  return {
    ...task,
    start: nextStart.toISOString(),
    status: 'todo',
    completedAt: null,
    remindedAt: null,
    endRemindedAt: null,
  }
}
