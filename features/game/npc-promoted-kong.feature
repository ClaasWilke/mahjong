Feature: NPC Promoted Kong

  # Story 49: NPCs upgrade a declared Pung to a Promoted Kong on drawing the fourth tile
  #
  # Set-up note: an NPC with 1 declared Pung has 10 tiles in their concealed hand
  # (14 tiles total − 3 in the declared set − 1 for the upcoming draw).
  # After drawing the promoting tile, upgrading, drawing a replacement, and discarding,
  # the NPC ends with 10 tiles in hand + 1 declared Kong (4 tiles).
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters

  Background:
    Given a match is started

  Scenario: NPC promotes a declared Pung to a Kong when drawing the matching fourth tile
    Given NPC "South" has a declared Pung of "b1"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South" has 1 declared set of 4 tiles

  Scenario: NPC does not promote when the drawn tile does not match any declared Pung
    Given NPC "South" has a declared Pung of "b1"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b2"
    When NPC "South" takes a turn
    Then NPC "South" has 1 declared set of 3 tiles

  Scenario: After a Promoted Kong the NPC has 10 tiles in hand
    Given NPC "South" has a declared Pung of "b1"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South" has 10 tiles in hand

  Scenario: After a Promoted Kong the NPC discards one tile
    Given NPC "South" has a declared Pung of "b1"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South"'s discard pile contains 1 tile

  Scenario: After a Promoted Kong the wall has two fewer tiles than before the turn
    Given NPC "South" has a declared Pung of "b1"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    And I note the current tile count in the wall
    When NPC "South" takes a turn
    Then the wall has 2 fewer tiles than noted

  # Story 50: a declared Chow must not be promotable to a Kong

  Scenario: NPC does not promote a declared Chow to a Kong when drawing a tile matching a Chow tile
    Given NPC "South" has a declared Chow of "b1 b2 b3"
    And NPC "South" holds these tiles: "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South" has 1 declared set of 3 tiles