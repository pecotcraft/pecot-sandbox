# order-app

注文を管理するコマンドです。どのコマンドも、月を `2026-11` の形で指定します。

- `node order-app/bin/summary.mjs <月>`: 月の売上の合計を表示する
- `node order-app/bin/export.mjs <月>`: 月の注文を CSV で書き出す
- `node order-app/bin/count.mjs <月>`: 月の注文の件数を表示する
