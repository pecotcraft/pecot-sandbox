Feature: tax

  Rule: tax は、税抜の金額を指定されると、税込の金額を返す

    @component
    Scenario: 1000 円の商品の税込の金額を計算すると、1100 円を返す
      Given 税抜の金額が 1000 円の商品がある
      When 店舗の担当者が、商品の税込の金額を計算する
      Then 1100 円が表示される
