const TAX_RATE_PERCENT = 10

export function taxIncluded(price) {
  // 1.1 を掛けると 100 円が 110.00000000000001 円になるため、整数で掛けてから割る
  return (price * (100 + TAX_RATE_PERCENT)) / 100
}
