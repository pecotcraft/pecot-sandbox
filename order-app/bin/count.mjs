import { ordersOf } from '../src/orders.mjs'

console.log(`${ordersOf(process.argv[2]).reduce((count) => count + 1, 0)} 件`)
