import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { delimiter, join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const weekly = fileURLToPath(new URL('../bin/weekly.mjs', import.meta.url))

// GitHub の代わりに、作成を依頼された Issue をファイルに保存する gh
const fakeGh = `#!${process.execPath}
const { writeFileSync } = require('node:fs')
const args = process.argv.slice(2)
if (args[0] !== 'api' || args[1] !== 'repos/{owner}/{repo}/issues') {
  console.error('unexpected gh call: ' + args.join(' '))
  process.exit(1)
}
const fields = args.filter((_, i) => args[i - 1] === '-f').map((field) => {
  const at = field.indexOf('=')
  return [field.slice(0, at), field.slice(at + 1)]
})
writeFileSync(process.env.FAKE_GITHUB_ISSUE, JSON.stringify(Object.fromEntries(fields)))
console.log('https://github.com/example/order-app/issues/1')
`

test('りんごの 1000 円の注文がある週の週報を作成すると、合計 1000 円の Issue が表示される', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'weekly-'))
  t.after(() => rmSync(dir, { recursive: true }))
  const gh = join(dir, 'gh')
  writeFileSync(gh, fakeGh)
  chmodSync(gh, 0o755)
  const issueFile = join(dir, 'issue.json')
  const ordersFile = join(dir, 'orders.json')

  // Given: 週の前日と翌週の最初の日の注文は、合計に含まれない
  writeFileSync(
    ordersFile,
    JSON.stringify([
      { id: 'A-000', date: '2026-11-01', item: 'ぶどう', price: 500 },
      { id: 'A-001', date: '2026-11-03', item: 'りんご', price: 1000 },
      { id: 'A-002', date: '2026-11-09', item: 'みかん', price: 300 },
    ]),
  )

  // When
  const result = spawnSync(process.execPath, [weekly, '2026-11-02'], {
    encoding: 'utf8',
    env: {
      ...process.env,
      PATH: `${dir}${delimiter}${process.env.PATH}`,
      ORDERS_FILE: ordersFile,
      FAKE_GITHUB_ISSUE: issueFile,
    },
  })

  // Then
  assert.equal(result.status, 0, result.stderr)
  assert.ok(existsSync(issueFile), 'Issue が作成されていない')
  const issue = JSON.parse(readFileSync(issueFile, 'utf8'))
  assert.match(issue.title, /週報/)
  assert.match(issue.body, /合計: 1000 円/)
})
