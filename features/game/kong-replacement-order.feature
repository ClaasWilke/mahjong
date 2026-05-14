Feature: Kong Replacement Tile Order

  # Story 51: when drawing a Kong replacement tile, draw the upper tile from the wall end
  # before the lower tile, matching the physical dealing convention.
  #
  # The wall end stack has an upper (top) tile and a lower (bottom) tile.
  # The upper tile must always be drawn first for the first Kong, the lower second.
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: The first Kong replacement tile is the upper tile at the wall end
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the upper tile at the wall end is "dg"
    And the lower tile at the wall end is "dr"
    When the human player declares a Concealed Kong
    Then the human player's hand contains "dg"

  Scenario: The lower tile at the wall end is not drawn on the first replacement
    Given the human player's hand is "b1 b1 b1 b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2"
    And the upper tile at the wall end is "dg"
    And the lower tile at the wall end is "dr"
    When the human player declares a Concealed Kong
    Then the human player's hand does not contain "dr"