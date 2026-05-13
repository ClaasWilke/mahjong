Feature: Kong claim (discard)

  # Story 23: Human player declares a Kong on a discard; draw replacement tile from the wall end
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can claim a Kong when holding three tiles matching the discard
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    Then the human player can claim a Kong

  Scenario: Human cannot claim a Kong with only two matching tiles
    Given the human player's hand is "b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3"
    And NPC "South" has discarded "b1"
    Then the human player cannot claim a Kong

  Scenario: Human cannot claim a Kong when there is no pending discard
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    Then the human player cannot claim a Kong

  Scenario: After claiming a Kong the concealed hand has 11 tiles (3 used + 1 replacement drawn)
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the human player has 11 tiles in hand

  Scenario: After claiming a Kong one declared set of 4 tiles is recorded
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the human player has 1 declared set of 4 tiles

  Scenario: After claiming a Kong the NPC's discard pile loses the claimed tile
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then NPC "South"'s discard pile contains 0 tiles

  Scenario: After claiming a Kong the wall has one fewer tile
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    When the human player claims the Kong
    Then the wall has 1 fewer tile than before the Kong claim

  Scenario: Human cannot claim a Pung when a Kong is available
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b1"
    Then the human player cannot claim a Pung