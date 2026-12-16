import { test } from 'node:test'
import assert from 'node:assert/strict'
import { greet } from './greet.mjs'

test('空の名前を渡すと、名前が無いことを返す', () => {
  assert.equal(greet(''), '名前がありません')
})
