Feature: Highlight drawn tile

  # Story 38: Highlight the most recently drawn tile in the human player's hand

  Scenario: The newly drawn tile is highlighted after drawing
    Given I open the game
    When I click on tile 0 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then the drawn tile in the human player's area is highlighted

  Scenario: The highlight is cleared after discarding
    Given I open the game
    When I click on tile 0 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    And I click the drawn tile in the human player's area
    And I click the Discard button
    Then no tile in the human player's area is highlighted as drawn