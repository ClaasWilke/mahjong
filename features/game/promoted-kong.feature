Feature: Promoted Kong

  # Story 25: Human player upgrades a declared Pung to a Promoted Kong on drawing the fourth tile.
  # After the upgrade a replacement tile is drawn from the wall end (same as other Kong types).
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons
  #
  # Set-up note: "the human player has a declared Pung of X" injects a 3-tile declared set
  # without removing tiles from hand, so hand + declared sizes are set independently.
  # With 1 declared set the "just drew" hand size is 14 − 3×1 = 11 tiles.

  Background:
    Given a match is started

  Scenario: Human can declare a Promoted Kong when holding the 4th tile of a declared Pung
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    Then the human player can declare a Promoted Kong

  Scenario: Human cannot declare a Promoted Kong when no hand tile matches a declared Pung
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3"
    Then the human player cannot declare a Promoted Kong

  Scenario: Human cannot declare a Promoted Kong when there are no declared Pungs
    Given the human player's hand is "b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    Then the human player cannot declare a Promoted Kong

  Scenario: After promoting the declared set has 4 tiles
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Promoted Kong
    Then the human player has 1 declared set of 4 tiles

  Scenario: After promoting the hand size is unchanged because a replacement tile is drawn
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Promoted Kong
    Then the human player has 11 tiles in hand

  Scenario: After promoting the wall has one fewer tile
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Promoted Kong
    Then the wall has 1 fewer tile than before the Kong claim

  Scenario: After promoting the player must discard
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Promoted Kong
    Then the human player must discard a tile

  Scenario: The promoted Kong is not marked as concealed
    Given the human player has a declared Pung of "b1"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    When the human player declares a Promoted Kong
    Then the declared Kong is not marked as concealed

  # Story 50: a declared Chow must not be promotable to a Kong

  Scenario: Human cannot declare a Promoted Kong when the matching declared set is a Chow, not a Pung
    Given the human player has a declared Chow of "b1 b2 b3"
    And the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    Then the human player cannot declare a Promoted Kong

  Scenario: Human can declare a Promoted Kong for a Pung when a Chow with a matching tile is also declared
    Given the human player has a declared Pung of "b4"
    And the human player has a declared Chow of "b1 b2 b3"
    And the human player's hand is "b1 b4 b5 b6 b7 b8 b9 c1"
    Then the human player can declare a Promoted Kong