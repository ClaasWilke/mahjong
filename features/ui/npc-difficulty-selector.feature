Feature: NPC Difficulty Selector
  The player can choose the NPC difficulty from the game page.
  The choice persists for the current match and carries over to new matches.

  Scenario: Difficulty selector is visible with three options and defaults to Offensive
    Given I open the game
    Then the difficulty selector shows options "Random", "Defensive", and "Offensive"
    And "Offensive" is the selected difficulty

  Scenario: Player can change the difficulty to Defensive
    Given I open the game
    When the player selects "Defensive" difficulty
    Then "Defensive" is the selected difficulty