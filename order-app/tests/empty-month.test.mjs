// features/summary.feature と features/export.feature のシナリオのテスト。テストの名前は、シナリオの名前と同じにする。
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { after, before, test } from 'node:test'
import { fileURLToPath } from 'node:url'

let directory
let ordersFile

before(() => {
  directory = mkdtempSync(join(tmpdir(), 'order-app-'))
  ordersFile = join(directory, 'orders.json')
  writeFileSync(ordersFile, JSON.stringify([{ id: 'A-001', date: '2026-11-03', item: 'りんご', price: 1000 }]))
})

after(() => rmSync(directory, { recursive: true, force: true }))

function run(command, month) {
  const script = fileURLToPath(new URL(`../bin/${command}.mjs`, import.meta.url))
  return spawnSync(process.execPath, [script, month], {
    encoding: 'utf8',
    env: { ...process.env, ORDERS_FILE: ordersFile },
  })
}

test('注文が 0 件の 2026 年 12 月を集計すると、「合計: 0 円」を表示する', () => {
  const result = run('summary', '2026-12')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout, '合計: 0 円\n')
})

test('注文が 0 件の 2026 年 12 月を書き出すと、「日付,商品,金額」の行だけを出力する', () => {
  const result = run('export', '2026-12')
  assert.equal(result.status, 0, result.stderr)
  assert.equal(result.stdout, '日付,商品,金額\n')
})
