Feature: Score display at match end

  # Story 26: Display a score breakdown at match end (via the score dialog)

  Scenario: A score breakdown is shown when the human player wins
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    Then the score dialog contains a "Base" line
    And the score dialog shows the total score

  Scenario: The minimum total score is 8 for a bare win
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    Then the score total shown is at least 8

  Scenario: A score breakdown is shown when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    When I click "Score Breakdown"
    Then the score dialog contains a "Base" line
    And the score dialog shows the total score

  # Story 105: Fix: banner score matches the breakdown total when wind tiles score

  Scenario: The banner score matches the breakdown total when the player holds a wind Pung
    Given I open the game
    And the human player has won with a declared East Wind Pung via the test hook
    When I click "Score Breakdown"
    Then the banner score matches the breakdown total