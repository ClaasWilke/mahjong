Feature: NPC turns

  # Story 11: NPCs take their turns automatically (draw and discard)

  Scenario: An NPC draws and then discards, keeping 13 tiles in hand
    Given a match is started
    When NPC "South" takes a turn
    Then NPC "South" has 13 tiles in hand

  Scenario: An NPC's turn consumes one tile from the wall
    Given a match is started
    When NPC "South" takes a turn
    Then 82 tiles remain in the wall

  Scenario: An NPC's discarded tile is added to their discard pile
    Given a match is started
    When NPC "South" takes a turn
    Then NPC "South"'s discard pile contains 1 tile

  Scenario: All three NPCs taking their turns consume three wall tiles
    Given a match is started
    When all NPCs take their turns
    Then 80 tiles remain in the wall

  Scenario: Each NPC has exactly one tile in their discard pile after taking a turn
    Given a match is started
    When all NPCs take their turns
    Then NPC "South"'s discard pile contains 1 tile
    And NPC "West"'s discard pile contains 1 tile
    And NPC "North"'s discard pile contains 1 tile