Feature: Concealed Kong

  # Story 24: Human player declares a Concealed Kong from four in-hand tiles; draw replacement tile
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can declare a Concealed Kong when holding four identical tiles after drawing
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    Then the human player can declare a Concealed Kong

  Scenario: Human cannot declare a Concealed Kong with only three identical tiles
    Given the human player's hand is "b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3"
    Then the human player cannot declare a Concealed Kong

  Scenario: Human cannot declare a Concealed Kong before drawing (13 tiles in hand)
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1"
    Then the human player cannot declare a Concealed Kong

  Scenario: Human cannot declare a Concealed Kong while a pending NPC discard awaits
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And NPC "South" has discarded "b2"
    Then the human player cannot declare a Concealed Kong

  Scenario: After declaring a Concealed Kong the hand has 11 tiles (4 used + 1 replacement drawn)
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Concealed Kong
    Then the human player has 11 tiles in hand

  Scenario: After declaring a Concealed Kong one declared set of 4 tiles is recorded
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Concealed Kong
    Then the human player has 1 declared set of 4 tiles

  Scenario: After declaring a Concealed Kong the wall has one fewer tile
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Concealed Kong
    Then the wall has 1 fewer tile than before the Kong claim

  Scenario: A declared Concealed Kong is marked as concealed
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Concealed Kong
    Then the declared set is marked as concealed