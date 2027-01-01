import { ordersOf } from '../src/orders.mjs'

const prices = ordersOf(process.argv[2]).map((order) => order.price)
console.log(`合計: ${prices.reduce((sum, price) => sum + price, 0)} 円`)
