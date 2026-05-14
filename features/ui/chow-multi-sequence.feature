Feature: Chow claim — multiple sequence buttons

  # Story 68: when multiple Chow sequences are possible, one button per sequence is shown
  # so that the player can choose which sequence to form.

  Background:
    Given I open the game

  Scenario: Two Chow buttons appear when two sequences are available
    Given the game is set up with a pending multi-sequence Chow claim via the test hook
    Then I see 2 Chow buttons

  Scenario: Each Chow button is labelled with its sequence tiles
    Given the game is set up with a pending multi-sequence Chow claim via the test hook
    Then the Chow buttons are labelled differently

  Scenario: Clicking the first Chow button claims the first sequence
    Given the game is set up with a pending multi-sequence Chow claim via the test hook
    When I click the first Chow button
    Then I see 1 declared set in the human player's meld area

  Scenario: Clicking the second Chow button claims the second sequence
    Given the game is set up with a pending multi-sequence Chow claim via the test hook
    When I click the second Chow button
    Then I see 1 declared set in the human player's meld area