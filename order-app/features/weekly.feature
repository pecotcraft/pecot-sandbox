Feature: weekly

  Rule: weekly は、週報の作成を依頼されると、週の売上の合計を記載した Issue を GitHub に作成する

    @system
    Scenario: りんごの 1000 円の注文がある週の週報を作成すると、合計 1000 円の Issue が表示される
      Given 11 月 2 日からの週に、1000 円のりんごの注文が 1 件ある
      When 店長が、11 月 2 日からの週の週報の作成を依頼する
      Then GitHub に、合計 1000 円と記載した週報の Issue が表示される
