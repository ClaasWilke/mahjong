Feature: NPC Mahjong declaration

  # Story 17: NPCs automatically declare Mahjong when they draw a winning tile

  Background:
    Given a match is started

  Scenario: NPC South wins by drawing the tile that completes a winning hand
    Given NPC "South" holds these 13 tiles: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And the next wall tile is "c4"
    When NPC "South" takes a turn
    Then the match status is "win"
    And player 1 is the winner

  Scenario: NPC does not discard when declaring Mahjong
    Given NPC "South" holds these 13 tiles: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And the next wall tile is "c4"
    When NPC "South" takes a turn
    Then NPC "South" has 14 tiles in hand
    And NPC "South"'s discard pile contains 0 tiles

  Scenario: NPC plays normally when draw does not complete a winning hand
    Given NPC "South" holds these 13 tiles: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And the next wall tile is "m1"
    When NPC "South" takes a turn
    Then the match status is "playing"
    And NPC "South" has 13 tiles in hand

  Scenario: Any NPC position can win
    Given NPC "North" holds these 13 tiles: "we we we ws ws ws ww ww ww dg dg dg dr"
    And the next wall tile is "dr"
    When NPC "North" takes a turn
    Then the match status is "win"
    And player 3 is the winner