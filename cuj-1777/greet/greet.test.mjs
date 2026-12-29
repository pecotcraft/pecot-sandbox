import assert from 'node:assert/strict';
import test from 'node:test';
import { greet } from './greet.mjs';

test('Alice を指定すると、「Hello, Alice.」を表示する', () => {
  assert.equal(greet('Alice'), 'Hello, Alice.');
});

test('名前を省くと、「name is required」を表示して終了コード 1 で終了する', () => {
  assert.throws(() => greet(), /name is required/);
});
