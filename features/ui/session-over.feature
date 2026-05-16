Feature: Session Over screen after all four rounds complete

  # Story 31: After all four wind rounds (East → South → West → North) have
  # been played, display a "Session Over" screen with final scores and the winner.
  # A "New Session" button resets everything and starts fresh.

  Background:
    Given I open the game
    And the session is in the last deal of the North Round via the test hook

  Scenario: Clicking "Next Game" after the last North Round deal shows the Session Over banner
    Given NPC South has won via the test hook
    When I click the "Next Game" button
    Then the Session Over banner is visible

  Scenario: The Session Over banner is not shown mid-session
    Then the Session Over banner is not visible

  Scenario: The Session Over banner shows each player's total session score
    Given NPC South has won via the test hook
    When I click the "Next Game" button
    Then the Session Over banner shows a score for "East"
    And the Session Over banner shows a score for "South"
    And the Session Over banner shows a score for "West"
    And the Session Over banner shows a score for "North"

  Scenario: The Session Over banner announces the player with the highest score as winner
    Given NPC South has won via the test hook
    When I click the "Next Game" button
    Then the Session Over banner announces a winner

  Scenario: If the dealer wins the last North Round deal the session does not end yet
    Given NPC North has won via the test hook
    When I click the "Next Game" button
    Then the Session Over banner is not visible
    And the round indicator shows "North Round"

  Scenario: Clicking "New Session" resets session scores and starts a new game
    Given NPC South has won via the test hook
    When I click the "Next Game" button
    And I click the "New Session" button
    Then the session score shown for "East" is 0
    And the session score shown for "South" is 0
    And the Session Over banner is not visible