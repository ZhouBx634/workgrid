import assert from 'node:assert/strict'
import { EMPTY_DRAFT, SLOT_MINUTES, durationLabel, fromDateTimeLocal, parseTags, toDateTimeLocal } from './src/app/config.ts'

assert.equal(SLOT_MINUTES, 15)
assert.deepEqual(EMPTY_DRAFT, { title: '', color: 'blue', duration: 60, tags: [] })
assert.equal(durationLabel(45), '45 分钟')
assert.equal(durationLabel(60), '1 小时')
assert.equal(durationLabel(90), '1 小时 30 分钟')
assert.deepEqual(parseTags('客户, 重要，客户,  '), ['客户', '重要'])

const value = '2026-10-03T08:15:00.000Z'
assert.equal(fromDateTimeLocal(toDateTimeLocal(value)), value)
assert.equal(toDateTimeLocal(null), '')
assert.equal(fromDateTimeLocal(''), null)

console.log('app config tests passed')
