import assert from 'node:assert/strict'
import { test } from 'node:test'
import { greet } from './greet.mjs'

test('名前を渡すと挨拶を返す', () => {
  assert.equal(greet('Alice'), 'Hello, Alice!')
})

test('「 Alice 」を指定すると、「Hello, Alice!」を返す', () => {
  assert.equal(greet(' Alice '), 'Hello, Alice!')
})
