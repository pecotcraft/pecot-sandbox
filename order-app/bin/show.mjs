import { readFileSync } from 'node:fs'

const order = JSON.parse(readFileSync(new URL('../data/orders.json', import.meta.url), 'utf8')).find((each) => each.id === process.argv[2])
console.log(`${order.id} ${order.item}: 注文日から ${order.days} 日`)
