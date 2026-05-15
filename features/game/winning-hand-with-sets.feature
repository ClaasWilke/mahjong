Feature: Winning hand check respects declared sets
  The Mahjong win check must test only in-hand tiles against the remaining
  sets needed, not re-decompose locked declared sets. Free re-decomposition
  can yield false positives when declared-set tiles also happen to form
  valid sequences.

  # Exact repro from the bug report: two declared Pungs of Bamboo 3 and Bamboo 6.
  # The remaining hand + Bamboo 2 looks like a valid Mahjong if the engine can
  # freely reuse the declared Bamboo-3 tiles in sequences — which it must not.
  Scenario: Repro — declared Pungs must not be reused as part of sequences
    Given the player has 2 declared sets
    And the remaining hand is "bamboo-4, bamboo-4, bamboo-4, bamboo-5, bamboo-5, bamboo-8, bamboo-8"
    When the player considers claiming "bamboo-2" for Mahjong
    Then the claim does not complete a winning hand

  Scenario: A tile that genuinely completes the hand with two declared sets is recognised
    Given the player has 2 declared sets
    And the remaining hand is "bamboo-1, bamboo-2, bamboo-3, bamboo-7, bamboo-8, bamboo-9, circles-5"
    When the player considers claiming "circles-5" for Mahjong
    Then the claim completes a winning hand

  Scenario: With no declared sets a standard 14-tile winning hand is still recognised
    Given the player has 0 declared sets
    And the remaining hand is "bamboo-1, bamboo-2, bamboo-3, circles-1, circles-2, circles-3, characters-1, characters-2, characters-3, bamboo-5, bamboo-5, bamboo-7, bamboo-8"
    When the player considers claiming "bamboo-9" for Mahjong
    Then the claim completes a winning hand