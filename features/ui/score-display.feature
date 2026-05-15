Feature: Score display at match end

  # Story 26: Display a score breakdown at match end

  Scenario: A score breakdown is shown when the human player wins
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then I see a score breakdown in the win banner
    And the score breakdown contains a "Base" line
    And the score breakdown shows a total

  Scenario: The minimum total score is 8 for a bare win
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then the score total shown is at least 8

  Scenario: A score breakdown is shown when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    Then I see a score breakdown in the win banner
    And the score breakdown shows a total