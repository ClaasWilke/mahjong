Feature: Action log entries for bonus tiles drawn during regular play

  # (S132) When a player draws a bonus tile from the wall during regular play the
  # action log must show an entry for the bonus draw — not only during the deal phase.

  Background:
    Given I open the game

  Scenario: Drawing a bonus tile as the human player appears in the action log
    Given the game is set up for a bonus tile draw by the human via the test hook
    When I click the Draw button
    Then the action log contains "bonus tile"

  Scenario: An NPC drawing a bonus tile appears in the action log
    Given the game is set up so the first NPC will draw a bonus tile via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "bonus tile"

  Scenario: The NPC bonus tile draw entry is immediately followed by the NPC discard entry
    Given the game is set up so the first NPC will draw a bonus tile via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And the NPC discard piles together show 3 tiles
    Then the action log entry following "(bonus tile)" is "discarded"