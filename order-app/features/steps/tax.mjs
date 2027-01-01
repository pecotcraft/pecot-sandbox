import assert from 'node:assert/strict'
import { Given, When, Then } from '@cucumber/cucumber'
import { taxIncluded } from '../../src/tax.mjs'

Given('税抜の金額が {int} 円の商品がある', function (price) {
  this.price = price
})

When('店舗の担当者が、商品の税込の金額を計算する', function () {
  this.result = taxIncluded(this.price)
})

Then('{int} 円が表示される', function (expected) {
  assert.equal(this.result, expected)
})
