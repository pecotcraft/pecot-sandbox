import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('./count.mjs', import.meta.url));

function run(args) {
  return spawnSync(process.execPath, [script, ...args], { encoding: 'utf8' });
}

test('引数を 3 つ指定すると、3 を出力する', () => {
  // Given 利用者が Node.js の使える端末にいる
  // When 利用者が node cuj/1095-849h/count.mjs a b c を打つ
  const result = run(['a', 'b', 'c']);
  // Then 標準出力に 3 と改行が出力され、終了コードが 0 になる
  assert.equal(result.stdout, '3\n');
  assert.equal(result.status, 0);
});

test('引数を指定しないと、0 を出力する', () => {
  // Given 利用者が Node.js の使える端末にいる
  // When 利用者が node cuj/1095-849h/count.mjs を打つ
  const result = run([]);
  // Then 標準出力に 0 と改行が出力され、終了コードが 0 になる
  assert.equal(result.stdout, '0\n');
  assert.equal(result.status, 0);
});

test('空白を含む引数と空の引数も、1 つずつ数える', () => {
  // Given 利用者が Node.js の使える端末にいる
  // When 利用者が node cuj/1095-849h/count.mjs "a b" "" を打つ
  const result = run(['a b', '']);
  // Then 標準出力に 2 と改行が出力される
  assert.equal(result.stdout, '2\n');
});
