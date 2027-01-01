---
name: return-order
description: 注文の返品を受け付けます。Use when a shop clerk asks to accept the return of an order.
---

# 返品の受け付け

店舗の担当者に注文番号を渡されたときに使う。

1. `node order-app/bin/show.mjs <注文番号>` で、注文日からの日数を読む
2. 注文日から 14 日以内なら、`node order-app/bin/refund.mjs <注文番号>` を実行する
3. 14 日を過ぎていれば、返品できないことを担当者に伝える
