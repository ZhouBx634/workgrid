import type { TaskColor, TaskDraft, TaskStatus, ViewMode } from '../types'

/** Shared presentation and input defaults for the WorkGrid shell. */
export const COLORS: Array<{ value: TaskColor; label: string }> = [
  { value: 'red', label: '红色' },
  { value: 'orange', label: '橙色' },
  { value: 'yellow', label: '黄色' },
  { value: 'green', label: '绿色' },
  { value: 'blue', label: '蓝色' },
  { value: 'indigo', label: '靛色' },
  { value: 'purple', label: '紫色' },
]

export const VIEW_LABELS: Record<ViewMode, string> = { today: '今日', month: '月', week: '周', day: '日' }

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: '待办',
  'in-progress': '进行中',
  completed: '已完成',
}

export const REMINDER_OPTIONS: Array<{ value: number | null; label: string }> = [
  { value: null, label: '不提醒' },
  { value: 0, label: '开始时' },
  { value: 5, label: '提前 5 分钟' },
  { value: 10, label: '提前 10 分钟' },
  { value: 15, label: '提前 15 分钟' },
  { value: 30, label: '提前 30 分钟' },
  { value: 60, label: '提前 1 小时' },
  { value: 1440, label: '提前 1 天' },
]

export const EMPTY_DRAFT: TaskDraft = { title: '', color: 'blue', duration: 60, tags: [] }
export const SLOT_MINUTES = 15

export function durationLabel(minutes: number) {
  if (minutes < 60) return `${minutes} 分钟`
  if (minutes % 60 === 0) return `${minutes / 60} 小时`
  return `${Math.floor(minutes / 60)} 小时 ${minutes % 60} 分钟`
}

export function parseTags(value: string) {
  return [...new Set(value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean))]
    .slice(0, 8)
    .map((tag) => tag.slice(0, 24))
}

export function toDateTimeLocal(value: string | null) {
  if (!value) return ''
  const date = new Date(value)
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16)
}

export function fromDateTimeLocal(value: string) {
  if (!value) return null
  const date = new Date(value)
  date.setSeconds(0, 0)
  return date.toISOString()
}
