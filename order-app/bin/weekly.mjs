import { execFileSync } from 'node:child_process'
import { ordersOf } from '../src/orders.mjs'

const firstDay = process.argv[2]
const end = new Date(firstDay)
end.setUTCDate(end.getUTCDate() + 7)
const nextWeek = end.toISOString().slice(0, 10)

const total = ordersOf('')
  .filter((order) => order.date >= firstDay && order.date < nextWeek)
  .reduce((sum, order) => sum + order.price, 0)

// {owner} と {repo} は、gh が cwd の git リポジトリの値に置き換える
execFileSync(
  'gh',
  [
    'api',
    'repos/{owner}/{repo}/issues',
    '-f',
    `title=週報: ${firstDay} からの週`,
    '-f',
    `body=合計: ${total} 円`,
    '--jq',
    '.html_url',
  ],
  { cwd: import.meta.dirname, stdio: 'inherit' },
)
