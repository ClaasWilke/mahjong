Feature: Seven Pairs — alternative winning hand

  # Story 128: A hand of exactly seven distinct pairs is a valid winning hand.
  # Win detection (isWinningHand / canWinWithHand), the shanten calculator,
  # scoring (+4 pts bonus), and NPC tenpai awareness all support it.

  # ── Win detection ─────────────────────────────────────────────────────────────

  Scenario: A hand of exactly seven different pairs is a winning hand
    Given a hand: "b1 b1 b2 b2 c3 c3 c4 c4 m5 m5 we we dr dr"
    Then the hand is a winning hand

  Scenario: Six pairs with one isolated tile is not yet a winning hand
    Given a hand: "b1 b1 b2 b2 c3 c3 c4 c4 m5 m5 we we dr"
    Then the hand is not a winning hand

  Scenario: Seven pairs with a duplicate tile type (four-of-a-kind) is not a winning hand
    # Four copies of b1 count as one pair for Seven Pairs, not two — so only 6 distinct pairs
    Given a hand: "b1 b1 b1 b1 b2 b2 c3 c3 c4 c4 m5 m5 we we"
    Then the hand is not a winning hand

  # canWinWithHand: Seven Pairs only valid when no sets are declared (declaredCount = 0)

  Scenario: Seven pairs completes a winning hand with no declared sets
    Given the player has 0 declared sets
    And the remaining hand is "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, Red Dragon, Red Dragon"
    When the player considers claiming "East Wind" for Mahjong
    Then the claim completes a winning hand

  Scenario: Seven pairs does not complete a winning hand when one set is declared
    Given the player has 1 declared sets
    And the remaining hand is "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, Red Dragon"
    When the player considers claiming "characters-5" for Mahjong
    Then the claim does not complete a winning hand

  # ── Shanten ──────────────────────────────────────────────────────────────────

  Scenario: Six pairs in a 13-tile hand is tenpai for Seven Pairs (shanten 0)
    Given a tile hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, East Wind, Red Dragon" with 0 declared melds
    Then the shanten number is 0

  Scenario: Five pairs in a 13-tile hand is one step from tenpai (shanten 1)
    Given a tile hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, Green Dragon, Red Dragon" with 0 declared melds
    Then the shanten number is 1

  Scenario: A winning Seven Pairs hand has shanten -1
    Given a tile hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, East Wind, Red Dragon, Red Dragon" with 0 declared melds
    Then the shanten number is -1

  # ── Scoring ───────────────────────────────────────────────────────────────────

  Scenario: Seven Pairs hand earns the Seven Pairs bonus
    # Mixed-suit hand: 7 pairs from three suits, no flush, no honour pairs
    When I calculate the score for a winning hand of "bamboo-2, bamboo-2, bamboo-4, bamboo-4, circles-3, circles-3, circles-6, circles-6, characters-5, characters-5, characters-7, characters-7, bamboo-6, bamboo-6"
    Then the breakdown contains "Seven Pairs: 4 pts"

  Scenario: Seven Pairs hand also earns the All Concealed bonus and totals correctly
    When I calculate the score for a winning hand of "bamboo-2, bamboo-2, bamboo-4, bamboo-4, circles-3, circles-3, circles-6, circles-6, characters-5, characters-5, characters-7, characters-7, bamboo-6, bamboo-6"
    Then the breakdown contains "All Concealed: 10 pts"
    And the total is 22

  Scenario: Dragon pair within a Seven Pairs hand scores a Dragon Pair bonus
    When I calculate the score for a winning hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, East Wind, Red Dragon, Red Dragon"
    Then the breakdown contains "Dragon Pair: 2 pts"

  Scenario: Seven Pairs hand does not score All Pungs
    When I calculate the score for a winning hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, East Wind, Red Dragon, Red Dragon"
    Then the breakdown does not contain a line labelled "All Pungs"

  # ── NPC awareness ─────────────────────────────────────────────────────────────

  # An NPC in tenpai for Seven Pairs (shanten 0) should refuse a Pung claim that
  # would destroy the concealed hand and forfeit the Seven Pairs win condition.
  Scenario: Offensive NPC in Seven Pairs tenpai refuses a Pung claim
    Given an NPC hand of "bamboo-1, bamboo-1, bamboo-2, bamboo-2, circles-3, circles-3, circles-4, circles-4, characters-5, characters-5, East Wind, Green Dragon, Green Dragon"
    And the NPC is considering claiming "Green Dragon"
    When the NPC evaluates whether to claim the Pung
    Then the NPC should not claim the Pung