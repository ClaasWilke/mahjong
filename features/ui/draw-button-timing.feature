Feature: Draw button timing after skipping a claim
  The Draw button must not appear while NPC players still need to take
  their regular turns after the human declines a claim.
  It should only become available once all pending NPC turns have resolved.

  Scenario: Draw button is hidden immediately after skipping when NPC turns are still pending
    Given I open the game
    And NPC turns are delayed so their moves are visible
    And a pending claim exists with NPC turns still to play
    When the human player skips the claim
    Then the Draw button is not visible

  Scenario: Draw button is visible when it is the human player's turn to draw with no pending NPC turns
    Given I open the game
    And it is the human player's turn to draw
    Then the Draw button is visible