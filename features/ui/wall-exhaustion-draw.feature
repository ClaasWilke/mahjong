Feature: Draw banner when the wall wraps into a null position

  # Story 69: The wall uses modular wrap-around (% 136). When nextDrawIndex wraps
  # back into the dealt zone, the position is null even though remainingWallTiles
  # still reports tiles elsewhere. The fix: treat a null draw position the same as
  # an exhausted wall and end the match as a draw.

  Scenario: Draw banner appears when the human draws and the next wall position is null
    Given I open the game
    And the human player is ready to draw via the test hook
    And the next draw position has been nulled via the test hook
    When I click the Draw button
    Then I see a draw result banner

  Scenario: Draw banner appears when an NPC draws and the next wall position is null
    Given I open the game
    And the game is set up for safe discards via the test hook
    And the next draw position has been nulled via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then I see a draw result banner