Feature: Remaining tile count

  # Story 12: Display remaining tile count in the wall

  Scenario: The remaining tile count is shown at game start
    Given I open the game
    Then I see the remaining tile count as 83

  Scenario: The count decreases after NPCs take their turns
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then I see the remaining tile count as 80

  Scenario: The count decreases further after the human player draws
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then I see the remaining tile count as 79