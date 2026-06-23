Feature: NPC Difficulty Selector
  The player can choose the NPC difficulty via the app header NPC menu.
  The choice persists for the current match and carries over to new matches.

  Background:
    Given I open the game
  Scenario: Settings menu contains a Difficulty section with three options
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

  Scenario: Chosen difficulty is remembered across page reloads
    # Story 147: the player's difficulty choice is stored in the browser
    # and pre-selected the next time the game is opened.
    Given I open the NPC menu
    And the player selects "Defensive" difficulty
    When I reload the page
    And I open the NPC menu
    Then "Defensive" is the selected difficulty

  Scenario: Chosen difficulty carries over to the next game
    Given NPC South has won via the test hook
    And I open the NPC menu
    And the player selects "Defensive" difficulty
    When I start a new match
    And I open the NPC menu
    Then "Defensive" is the selected difficulty

  Scenario: Chosen difficulty carries over to a new session
    Given I open the NPC menu
    And the player selects "Defensive" difficulty
    When I open the Match menu
    And I click the "New Session" menu item
    And I confirm the New Session dialog
    And I open the NPC menu
    Then "Defensive" is the selected difficulty