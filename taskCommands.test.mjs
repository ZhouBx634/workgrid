import assert from 'node:assert/strict'
import { createTask, moveTaskToDate, scheduleTask, setTaskStatus, unscheduleTask } from './src/domain/taskCommands.ts'

const now = new Date('2026-12-19T08:00:00.000Z')
const task = createTask({
  id: 'task-1',
  title: '  规划迭代  ',
  color: 'blue',
  duration: 90,
  start: null,
  tags: ['产品', '重点'],
}, now)

assert.equal(task.title, '规划迭代')
assert.equal(task.createdAt, now.toISOString())
assert.equal(task.status, 'todo')
assert.equal(task.start, null)
assert.deepEqual(task.tags, ['产品', '重点'])

const started = setTaskStatus(task, 'in-progress', now)
assert.equal(started.status, 'in-progress')
assert.equal(started.completedAt, null)

const completed = setTaskStatus(task, 'completed', now)
assert.equal(completed.status, 'completed')
assert.equal(completed.completedAt, now.toISOString())
const completedAgain = setTaskStatus({ ...completed, completedAt: '2026-12-19T09:00:00.000Z' }, 'completed', now)
assert.equal(completedAgain.completedAt, now.toISOString())

const scheduled = scheduleTask(task, new Date('2026-12-20T02:30:00.000Z'))
assert.equal(scheduled.start, '2026-12-20T02:30:00.000Z')
assert.equal(scheduled.status, 'todo')
const reopened = scheduleTask({ ...completed, remindedAt: '2026-12-19T09:00:00.000Z', endRemindedAt: '2026-12-19T10:00:00.000Z' }, new Date('2026-12-20T02:30:00.000Z'), true)
assert.equal(reopened.status, 'todo')
assert.equal(reopened.completedAt, null)
assert.equal(reopened.remindedAt, null)
assert.equal(reopened.endRemindedAt, null)

const unscheduled = unscheduleTask({ ...started, start: '2026-12-20T02:30:00.000Z' })
assert.equal(unscheduled.start, null)
assert.equal(unscheduled.status, 'todo')

const moved = moveTaskToDate({ ...completed, start: '2026-12-18T02:30:00.000Z' }, new Date('2026-12-21T00:00:00.000Z'))
assert.equal(moved.start, '2026-12-21T02:30:00.000Z')
assert.equal(moved.status, 'todo')
assert.equal(moved.completedAt, null)
assert.deepEqual(moveTaskToDate({ ...task, start: null }, new Date('2026-12-21T00:00:00.000Z')), task)

console.log('task command tests passed')
