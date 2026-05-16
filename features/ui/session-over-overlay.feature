Feature: Session Over screen displayed as a modal overlay

  # Story 96: The Session Over screen should appear as a centered modal overlay
  # above the game table, not replacing the main layout — so the board remains
  # visible behind the overlay for visual context.

  Background:
    Given I open the game
    And the session is in the last deal of the North Round via the test hook
    And NPC South has won via the test hook

  Scenario: The Session Over banner appears as an overlay while the game board remains visible
    When I click the "Next Game" button
    Then the Session Over banner is visible
    And the game board is visible

  Scenario: The Session Over overlay has a semi-transparent backdrop
    When I click the "Next Game" button
    Then the Session Over overlay has a backdrop
