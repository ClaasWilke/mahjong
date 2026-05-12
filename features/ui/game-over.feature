Feature: Game over screen

  # Story 13: Display a draw result when the wall is exhausted

  Scenario: A draw banner is shown when the wall is exhausted
    Given I open the game
    And the wall has been exhausted via the test hook
    Then I see a draw result banner

  Scenario: Action buttons are hidden when the match is a draw
    Given I open the game
    And the wall has been exhausted via the test hook
    Then the Draw button is not visible
    And the Discard button is not visible

  Scenario: The remaining tile count shows zero when the wall is exhausted
    Given I open the game
    And the wall has been exhausted via the test hook
    Then I see the remaining tile count as 0