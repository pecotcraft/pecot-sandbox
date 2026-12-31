import assert from 'node:assert/strict'
import { test } from 'node:test'
import { welcome } from './welcome.mjs'

test('名前を指定すると、Welcome で始まる文を返す', () => {
  assert.equal(welcome('Alice'), 'Welcome, Alice!')
})
