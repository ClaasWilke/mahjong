Feature: Score breakdown modal dialog

  # Story 76: Show the score breakdown in a modal dialog with a tile image next to each declared set

  Scenario: The win banner has a "Score Breakdown" button when the human player wins
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    Then the win banner has a "Score Breakdown" button

  Scenario: Clicking "Score Breakdown" opens a score dialog with the breakdown
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    Then the score dialog is visible
    And the score dialog contains a "Base" line
    And the score dialog shows the total score

  Scenario: The score dialog shows tile images next to each declared set
    Given I open the game
    And the human player has won with a declared Pung via the test hook
    When I click "Score Breakdown"
    Then the score dialog contains at least one tile image

  Scenario: Closing the score dialog hides it
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    And I close the score dialog
    Then the score dialog is not visible

  Scenario: The win banner has a "Score Breakdown" button when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    Then the win banner has a "Score Breakdown" button

  # Story 27: payment summary in the score dialog

  Scenario: The score dialog shows a payment summary when the human wins
    Given I open the game
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    Then the score dialog shows a payment summary

  Scenario: The score dialog shows a payment summary when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    When I click "Score Breakdown"
    Then the score dialog shows a payment summary