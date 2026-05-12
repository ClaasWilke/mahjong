Feature: Winning hand on claim or self-draw

  # Story 42: Fix: recognize a winning hand when claiming a Pung or Chow completes the hand,
  # or when drawing from the wall produces a complete 14-tile winning hand.
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Claiming a Pung ends the match when the resulting hand is complete
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c1 c2 c2"
    And NPC "South" has discarded "c2"
    When the human player claims the Pung
    Then the match status is "win"
    And the match winner is the human player

  Scenario: Claiming a Chow ends the match when the resulting hand is complete
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c1 c2 c3"
    And NPC "North" has discarded "c4"
    When the human player claims the Chow
    Then the match status is "win"
    And the match winner is the human player

  Scenario: Drawing the winning tile from the wall ends the match automatically
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And the next wall tile is "c4"
    When the human player draws from the wall
    Then the match status is "win"
    And the match winner is the human player

  Scenario: Claiming a Pung that does not complete a winning hand requires a discard
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 c4 c4 dg dg dr"
    And NPC "South" has discarded "c4"
    When the human player claims the Pung
    Then the match status is "playing"
    And the human player must discard a tile

  Scenario: Drawing the winning tile completes the hand when declared sets are already present
    Given the human player has a declared pung of "b1"
    And the human player has a declared pung of "b2"
    And the human player's hand is "b3 b3 b3 b4 b4 b4 b5"
    And the next wall tile is "b5"
    When the human player draws from the wall
    Then the match status is "win"
    And the match winner is the human player

  Scenario: Drawing a non-winning tile leaves the match in progress
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    And the next wall tile is "m1"
    When the human player draws from the wall
    Then the match status is "playing"
    And the human player has 14 tiles in hand