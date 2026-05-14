Feature: Human player declared sets layout

  # Story 44: declared sets are displayed side-by-side to the left of the remaining hand tiles.

  Background:
    Given I open the game
    And the game is set up with a pending Pung claim via the test hook

  Scenario: After claiming a Pung, the declared sets container appears to the left of the hand tiles
    When I click the Pung button
    Then the declared sets container is rendered before the hand tiles

  Scenario: After claiming a Pung, the declared set and remaining hand tiles are both visible
    When I click the Pung button
    Then I see 1 declared set in the human player's meld area
    And the human player has 11 selectable tiles in hand