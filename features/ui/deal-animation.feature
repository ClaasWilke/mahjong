Feature: Animated deal at game start

  # Story 45: When a match starts, tiles are revealed one at a time for all players
  # with a short pause between each so the deal is visible. The wall empties as
  # tiles are dealt. The board is locked for interaction until the deal completes.

  Scenario: All players have no tiles and the board is in dealing state right after page load
    Given the game page loads with a slow deal animation
    Then the board is in dealing state
    And I see 0 face-up tiles in the human player's area
    And I see 0 face-down tiles for each NPC player

  Scenario: After the deal animation completes, all players see their full hands
    Given I open the game
    Then I see 14 face-up tiles in the human player's area
    And I see 13 face-down tiles for each NPC player
    And the board is not in dealing state

  Scenario: Tile selection is blocked while the deal is in progress
    Given the game page loads with a slow deal animation
    Then the board is in dealing state
    And tile selection is blocked