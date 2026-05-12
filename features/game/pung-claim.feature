Feature: Pung claim

  # Story 18: Human player claims a discard to complete a Pung (triplet)
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can claim a Pung when holding a pair matching the discarded tile
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    Then the human player can claim a Pung

  Scenario: Human cannot claim a Pung with only one matching tile
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "c4"
    Then the human player cannot claim a Pung

  Scenario: Human cannot claim a Pung when there is no pending discard
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    Then the human player cannot claim a Pung

  Scenario: After claiming a Pung the concealed hand has 2 fewer tiles
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    When the human player claims the Pung
    Then the human player has 11 tiles in hand

  Scenario: After claiming a Pung one declared set of 3 tiles is recorded
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    When the human player claims the Pung
    Then the human player has 1 declared set of 3 tiles

  Scenario: After claiming a Pung the NPC's discard pile loses the claimed tile
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    When the human player claims the Pung
    Then NPC "South"'s discard pile contains 0 tiles

  Scenario: Skipping a claim leaves the hand and discard pile unchanged
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    When the human player skips the claim
    Then the human player has 13 tiles in hand
    And NPC "South"'s discard pile contains 1 tile