Feature: Human player turn

  # Story 9: Human player selects and discards one tile from their hand
  # Also covers the draw→discard cycle enabled by story 8

  Scenario: Clicking a tile selects it
    Given I open the game
    When I click on tile 1 in the human player's area
    Then tile 1 in the human player's area is selected

  Scenario: A Discard button appears when a tile is selected
    Given I open the game
    When I click on tile 1 in the human player's area
    Then I see the Discard button

  Scenario: Clicking a different tile switches the selection
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click on tile 5 in the human player's area
    Then tile 5 in the human player's area is selected
    And tile 1 in the human player's area is not selected

  Scenario: Discarding a selected tile leaves 13 tiles in the hand
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then I see 13 face-up tiles in the human player's area

  Scenario: After discarding, the Draw button appears
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button

  Scenario: After drawing, the human player has 14 tiles again
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then I see 14 face-up tiles in the human player's area

  # Story 56: tiles cannot be selected when discarding is not allowed

  Scenario: Clicking a tile before drawing does not select it
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click on tile 0 in the human player's area
    Then tile 0 in the human player's area is not selected

  Scenario: Clicking a tile after declaring Mahjong does not select it
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click on tile 0 in the human player's area
    Then tile 0 in the human player's area is not selected