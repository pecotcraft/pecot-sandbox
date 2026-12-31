import assert from 'node:assert/strict'
import { test } from 'node:test'
import { greet } from './greet.mjs'

test('名前を渡すと挨拶を返す', () => {
  assert.equal(greet('Alice'), 'Hello, Alice!')
})

test('名前の前後の空白を取り除く', () => {
  assert.equal(greet(' Alice '), 'Hello, Alice!')
})
