Feature: Active player highlight

  The player area of whoever is currently taking action is highlighted so the
  human player always knows who is active at a glance.

  Background:
    Given I open the game

  Scenario: Human player is highlighted at game start
    Then the East player area is highlighted as active

  Scenario: Human player is highlighted when it is their turn to draw
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then the East player area is highlighted as active

  Scenario: The discarding NPC is highlighted while a claim decision is pending
    Given the game is set up with a pending Pung claim via the test hook
    Then the South player area is highlighted as active

  Scenario: No player is highlighted after the game ends
    Given the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then no player area is highlighted as active