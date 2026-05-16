Feature: NPC turns (UI)

  # Story 11: NPCs take their turns automatically (draw and discard)
  # Story 59: add a short delay between NPC moves so the human player can follow the action

  Scenario: After the human player discards, all three NPCs automatically take their turns
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the NPC discard piles together show 3 tiles

  Scenario: After NPCs take their turns, the human player can draw again
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button

  Scenario: The action summary reflects NPC activity after the human discards
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action summary contains "drew a tile"