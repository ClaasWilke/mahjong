Feature: NPC Melded Kong from declared Pung

  # Story 64: NPCs can claim a melded Kong on a discard when they already have
  # a declared Pung of that tile — the Pung set is upgraded to a Kong.
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: NPC can claim a Melded Kong when holding a declared Pung matching the discard
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    Then NPC "South" can claim a Kong on the discard

  Scenario: NPC cannot claim a Kong with only a declared Pung but a different tile discarded
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b2"
    Then NPC "South" cannot claim a Kong on the discard

  Scenario: After an NPC claims a Melded Kong the declared Pung is upgraded to 4 tiles
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South" has 1 declared set of 4 tiles

  Scenario: After an NPC claims a Melded Kong a replacement tile is drawn from the wall
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South" has 10 tiles in hand

  Scenario: After an NPC claims a Melded Kong the human's discard pile loses the claimed tile
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then the human player's discard pile contains 0 tiles

  Scenario: After an NPC claims a Melded Kong the wall has one fewer tile
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then the wall has 1 fewer tile than before the NPC Kong claim

  Scenario: After an NPC claims a Melded Kong they discard a tile to their pile
    Given NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has a declared Pung of "b1"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South"'s discard pile contains 1 tile