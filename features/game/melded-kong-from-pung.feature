Feature: Melded Kong from declared Pung

  # Story 60: Human player can claim a melded Kong on a discard when they already
  # have a declared Pung of that tile — the Pung set is upgraded to a Kong.
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can claim a Melded Kong when holding a declared Pung matching the discard
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    Then the human player can claim a Kong

  Scenario: Human cannot claim a Pung when a Melded Kong is available
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    Then the human player cannot claim a Pung

  Scenario: After claiming a Melded Kong the declared Pung is upgraded to 4 tiles (not a new set)
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the human player has 1 declared set of 4 tiles

  Scenario: After claiming a Melded Kong a replacement tile is drawn from the wall
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the human player has 11 tiles in hand

  Scenario: After claiming a Melded Kong the NPC's discard pile loses the claimed tile
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then NPC "South"'s discard pile contains 0 tiles

  Scenario: After claiming a Melded Kong the wall has one fewer tile
    Given the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has a declared Pung of "b1"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the wall has 1 fewer tile than before the Kong claim