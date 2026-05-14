Feature: NPC Kong claim (discard)

  # Story 47: NPCs claim a Kong on a discard; draw replacement tile and discard
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: NPC can claim a Kong when holding three tiles matching the human's discard
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    Then NPC "South" can claim a Kong on the discard

  Scenario: NPC cannot claim a Kong with only two matching tiles
    Given NPC "South" holds these 13 tiles: "b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3"
    And the human player has discarded "b1"
    Then NPC "South" cannot claim a Kong on the discard

  Scenario: NPC cannot claim a Kong from their own discard
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has just discarded "b1"
    Then NPC "South" cannot claim a Kong on the discard

  Scenario: After an NPC claims a Kong they have 10 tiles in hand
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South" has 10 tiles in hand

  Scenario: After an NPC claims a Kong one 4-tile declared set is recorded
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South" has 1 declared set of 4 tiles

  Scenario: After an NPC claims a Kong the claimed tile is removed from the discard pile
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then the human player's discard pile contains 0 tiles

  Scenario: After an NPC claims a Kong the wall has one fewer tile
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then the wall has 1 fewer tile than before the NPC Kong claim

  Scenario: After an NPC claims a Kong they discard a tile to their own discard pile
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the human player has discarded "b1"
    When NPC "South" claims a Kong on the discard
    Then NPC "South"'s discard pile contains 1 tile