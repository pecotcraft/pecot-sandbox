import assert from 'node:assert/strict'
import { test } from 'node:test'
import { farewell } from './farewell.mjs'

test('名前を指定すると、Goodbye で始まる文を返す', () => {
  assert.equal(farewell('Alice'), 'Goodbye, Alice!')
})

test('名前が無いと、TypeError を throw する', () => {
  assert.throws(() => farewell(), TypeError)
  assert.throws(() => farewell(null), TypeError)
  assert.throws(() => farewell(''), TypeError)
})
