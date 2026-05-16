Feature: Dealer retains deal on a win (dealer's privilege)

  # Story 30: When the current dealer wins a game, they keep the deal for the
  # next game. The deal only passes when a non-dealer wins or the game is a draw.

  Background:
    Given I open the game

  Scenario: When the human dealer wins, they retain the deal
    Given the initial dealer is the human player via the test hook
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click the "Next Game" button
    Then the East player area shows a dealer indicator

  Scenario: When the human dealer wins, the round does not advance
    Given the initial dealer is the human player via the test hook
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click the "Next Game" button
    Then the round indicator shows "East Round"

  Scenario: When the human dealer wins, the deal position stays the same
    Given the initial dealer is the human player via the test hook
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click the "Next Game" button
    Then the deal position indicator shows "1st"

  Scenario: When the deal passes after a dealer win, the deal position advances
    Given the initial dealer is the human player via the test hook
    And the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click the "Next Game" button
    And NPC South has won via the test hook
    And I start a new match
    Then the deal position indicator shows "2nd"

  Scenario: When an NPC dealer wins, they retain the deal
    Given the initial dealer is the North player via the test hook
    And NPC North has won via the test hook
    When I click the "Next Game" button
    Then the North player area shows a dealer indicator

  Scenario: When an NPC dealer wins, the round does not advance
    Given the initial dealer is the North player via the test hook
    And NPC North has won via the test hook
    When I click the "Next Game" button
    Then the round indicator shows "East Round"

  Scenario: When a non-dealer wins, the deal passes to the next player
    Given the initial dealer is the human player via the test hook
    And NPC South has won via the test hook
    When I start a new match
    Then the South player area shows a dealer indicator

  Scenario: When the game is a draw, the deal passes to the next player
    Given the initial dealer is the human player via the test hook
    And the wall has been exhausted via the test hook
    When I click the "Next Game" button
    Then the South player area shows a dealer indicator