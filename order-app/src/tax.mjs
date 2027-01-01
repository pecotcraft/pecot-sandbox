const TAX_RATE_PERCENT = 10

export function taxIncluded(price) {
  // 1.1 を掛けると 1100 円が 1210.0000000000002 円になるため、整数で掛けてから割る
  return (price * (100 + TAX_RATE_PERCENT)) / 100
}
