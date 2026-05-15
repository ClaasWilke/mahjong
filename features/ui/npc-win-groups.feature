Feature: NPC winning hand grouped by sets

  # Story 84: NPC winning tiles grouped so the winning structure is clear at a glance

  Scenario: NPC winning hand is split into set groups
    Given I open the game
    And the game is set up so an NPC can win on the human's discard via the test hook
    When I click on tile 0 in the human player's area
    And I click the Discard button
    Then the winning NPC's concealed hand is shown in 5 groups