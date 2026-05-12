Feature: Winning hand display

  # Story 16: Display the winning hand and end the match

  Scenario: The winning hand is shown face-up after declaring Mahjong
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then I see the winning hand displayed with 14 face-up tiles

  Scenario: The win banner and winning hand are both visible together
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then I see a win banner
    And I see the winning hand displayed with 14 face-up tiles

  Scenario: The winning hand display is absent before the match ends
    Given I open the game
    Then the winning hand display is not visible