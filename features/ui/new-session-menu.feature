Feature: New Session menu entry resets the board at any time

  # Story 75: Let the player start a completely fresh session from the Match
  # menu at any point — not just after the session ends naturally.

  Background:
    Given I open the game

  Scenario: The Match menu contains a "New Session" entry
    When I open the Match menu
    Then the Match menu contains a "New Session" entry

  Scenario: Clicking "New Session" starts dealing a new game immediately
    When I open the Match menu
    And I click the "New Session" menu item
    Then the game is dealing

  Scenario: Clicking "New Session" resets all session scores to zero
    Given NPC South has won via the test hook
    When I start a new match
    And I open the Match menu
    And I click the "New Session" menu item
    Then the session score shown for "East" is 0
    And the session score shown for "South" is 0
    And the session score shown for "West" is 0
    And the session score shown for "North" is 0

  Scenario: Clicking "New Session" resets the round indicator to East Round
    Given the session is in the last deal of the North Round via the test hook
    When I open the Match menu
    And I click the "New Session" menu item
    Then the round indicator shows "East Round"

  Scenario: "New Session" works even while a game is in progress
    And the game is set up for safe discards via the test hook
    When I open the Match menu
    And I click the "New Session" menu item
    Then the game is dealing