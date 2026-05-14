Feature: NPC claim actions in the action log

  # Story 61: NPC claim actions (Pung, Kong, Mahjong) must appear in the action log.

  Background:
    Given I open the game

  Scenario: NPC Pung appears in the action log
    Given the game is set up for an NPC Pung claim via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "claimed a Pung"

  Scenario: NPC Kong appears in the action log
    Given the game is set up for an NPC Kong claim via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "claimed a Kong"