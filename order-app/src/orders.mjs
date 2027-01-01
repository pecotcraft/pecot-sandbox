import { readFileSync } from 'node:fs'

const file = process.env.ORDERS_FILE ?? new URL('../data/orders.json', import.meta.url)

export function ordersOf(month) {
  return JSON.parse(readFileSync(file, 'utf8')).filter((order) => order.date.startsWith(month))
}
