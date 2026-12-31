Feature: greet

  Rule: greet は、名前の前後の空白を取り除く

    @unit
    Scenario: 「 Alice 」を指定すると、「Hello, Alice!」を返す
      Given 名前の前後に空白がある
      When 利用者が挨拶を表示する
      Then 空白の無い挨拶が表示される
