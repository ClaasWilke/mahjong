Feature: NPC player names

  # Story 104: NPC players' names can be edited by clicking on them

  Background:
    Given I open the game

  Scenario: Clicking an NPC name reveals an editable input
    When I click on the NPC South name
    Then an NPC name input field is visible

  Scenario: NPC South name can be changed by clicking it
    When I set the NPC South name to "Alice"
    Then the NPC South label shows the name "Alice"

  Scenario: NPC West name can be changed by clicking it
    When I set the NPC West name to "Bob"
    Then the NPC West label shows the name "Bob"

  Scenario: NPC North name can be changed by clicking it
    When I set the NPC North name to "Carol"
    Then the NPC North label shows the name "Carol"

  Scenario: All three NPC names are independently editable
    When I set the NPC South name to "Alice"
    And I set the NPC West name to "Bob"
    And I set the NPC North name to "Carol"
    Then the NPC South label shows the name "Alice"
    And the NPC West label shows the name "Bob"
    And the NPC North label shows the name "Carol"

  Scenario: Clearing an NPC name input keeps the existing name
    When I set the NPC South name to "Alice"
    And I set the NPC South name to ""
    Then the NPC South label shows the name "Alice"

  Scenario: A renamed NPC keeps its name across a page reload
    When I set the NPC South name to "Alice"
    And I reload the page
    Then the NPC South label shows the name "Alice"

  Scenario: A renamed NPC keeps its name across the next game
    Given NPC South has won via the test hook
    And I set the NPC South name to "Alice"
    When I start a new match
    Then the NPC South label shows the name "Alice"

  Scenario: Starting a new session picks fresh NPC names
    When I set the NPC South name to "Alice"
    And I open the Match menu
    And I click the "New Session" menu item
    And I confirm the New Session dialog
    Then the NPC South label does not show the name "Alice"