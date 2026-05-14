Feature: Discard piles

  # Story 10: Display each player's discard pile

  Scenario: All four discard pile areas are present at game start
    Given I open the game
    Then I see discard pile areas for all 4 players

  Scenario: All discard piles are empty at game start
    Given I open the game
    Then all discard piles are empty

  Scenario: A discarded tile appears in the human player's discard pile
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the human player's discard pile shows 1 tile

  Scenario: Multiple discards accumulate in the human player's discard pile
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the human player's discard pile shows 2 tiles