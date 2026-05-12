Feature: Mahjong on discard

  # Story 20: Human player declares Mahjong on another player's discard
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can claim Mahjong when a pending discard completes their winning hand
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "c4"
    Then the human player can claim Mahjong on the discard

  Scenario: Human cannot claim Mahjong when the discard does not complete the hand
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "m1"
    Then the human player cannot claim Mahjong on the discard

  Scenario: Human cannot claim Mahjong on a discard when there is no pending claim
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    Then the human player cannot claim Mahjong on the discard

  Scenario: Claiming Mahjong on a discard sets the match status to "win"
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "c4"
    When the human player claims Mahjong on the discard
    Then the match status is "win"

  Scenario: Claiming Mahjong on a discard makes the human player the winner
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "c4"
    When the human player claims Mahjong on the discard
    Then the match winner is the human player

  Scenario: Claiming Mahjong on a discard removes the tile from the NPC's discard pile
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "South" has discarded "c4"
    When the human player claims Mahjong on the discard
    Then NPC "South"'s discard pile contains 0 tiles

  Scenario: Human can claim Mahjong on a discard from any NPC, not just North
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And NPC "West" has discarded "c4"
    Then the human player can claim Mahjong on the discard

  Scenario: Human can claim Mahjong when they have a declared set and the discard completes the remaining tiles
    Given the human player's hand is "b1 b2 b3 b7 b8 b9 c1 c2 c3 c4"
    And the human player has a declared Pung of "b4"
    And NPC "North" has discarded "c4"
    Then the human player can claim Mahjong on the discard