import { ordersOf } from '../src/orders.mjs'

const lines = ordersOf(process.argv[2]).map((order) => [order.date, order.item, order.price].join(','))
console.log('日付,商品,金額')
console.log(lines.reduce((text, line) => `${text}\n${line}`))
