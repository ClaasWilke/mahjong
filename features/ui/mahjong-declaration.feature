Feature: Mahjong button and win screen

  # Story 15: Human player can declare Mahjong on a self-draw win

  Scenario: The Mahjong button appears when the human holds a winning hand
    Given I open the game
    And the human player has been given a winning hand via the test hook
    Then I see the Mahjong button

  Scenario: Clicking the Mahjong button shows a win banner
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then I see a win banner

  Scenario: The Mahjong button is not visible when the human has 13 tiles
    Given I open the game
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the Mahjong button is not visible

  Scenario: After declaring Mahjong the action buttons are hidden
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then the Discard button is not visible
    And the Draw button is not visible
    And the Mahjong button is not visible