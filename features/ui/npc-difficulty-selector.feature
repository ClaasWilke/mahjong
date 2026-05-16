Feature: NPC Difficulty Selector
  The player can choose the NPC difficulty via the app header NPC menu.
  The choice persists for the current match and carries over to new matches.

  Background:
    Given I open the game

  Scenario: App header contains an "NPC" menu button
    Then I can see the app header menu button labelled "NPC"

  Scenario: NPC menu contains a Difficulty section with three options
    When I open the NPC menu
    Then the difficulty selector shows options "Random", "Defensive", and "Offensive"

  Scenario: Difficulty defaults to Offensive
    When I open the NPC menu
    Then "Offensive" is the selected difficulty

  Scenario: Player can change the difficulty to Defensive
    When I open the NPC menu
    And the player selects "Defensive" difficulty
    Then "Defensive" is the selected difficulty

  Scenario: The inline difficulty selector is no longer shown on the page
    Then the inline difficulty selector is not visible