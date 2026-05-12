Feature: NPC turns (UI)

  # Story 11: NPCs take their turns automatically (draw and discard)

  Scenario: After the human player discards, all three NPCs automatically take their turns
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the NPC discard piles together show 3 tiles

  Scenario: After NPCs take their turns, the human player can draw again
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button