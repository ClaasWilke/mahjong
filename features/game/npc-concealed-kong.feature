Feature: NPC Concealed Kong

  # Story 48: NPCs declare a Concealed Kong from four in-hand tiles; draw replacement tile and discard
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: NPC declares a Concealed Kong when drawing the fourth identical tile
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South" has 1 declared set of 4 tiles

  Scenario: NPC does not declare a Concealed Kong when the drawn tile does not complete four of a kind
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b2"
    When NPC "South" takes a turn
    Then NPC "South" has 0 declared sets

  Scenario: After a Concealed Kong the NPC has 10 tiles in hand
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South" has 10 tiles in hand

  Scenario: After a Concealed Kong the NPC discards one tile
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    When NPC "South" takes a turn
    Then NPC "South"'s discard pile contains 1 tile

  Scenario: After a Concealed Kong the wall has two fewer tiles than before the turn
    Given NPC "South" holds these 13 tiles: "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the next wall tile is "b1"
    And I note the current tile count in the wall
    When NPC "South" takes a turn
    Then the wall has 2 fewer tiles than noted