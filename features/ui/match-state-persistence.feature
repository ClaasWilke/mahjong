Feature: In-progress match state is saved to browser storage automatically

  # Story 144: the match is saved to the browser's storage at each point where
  # the human player has to act (after a draw, discard, claim/declare, or at the
  # start of a new game/round), so closing the browser or switching away does not
  # lose progress.

  Background:
    Given I open the game

  Scenario: The match is saved to browser storage once the deal completes
    Then the saved match state in browser storage has status "playing"
    And the saved match state in browser storage records the current dealer

  Scenario: After the human draws a tile, the saved state reflects the new hand
    Given the human player is ready to draw via the test hook
    When I click the Draw button
    Then the saved match state in browser storage shows 14 tiles in the human hand

  Scenario: After the human discards a tile, the saved state reflects the discard pile
    Given the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the saved match state in browser storage shows 1 tile in the human discard pile

  Scenario: The saved state includes the action log
    Given the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the saved match state in browser storage action log contains "discarded"