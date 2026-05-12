Feature: Action summary display

  A one-line summary of the most recent game action is shown on screen so the player
  always knows what just happened without having to track every move themselves.

  Background:
    Given I open the game

  Scenario: Summary shown after human draws a tile
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then the action summary reads "You drew a tile"

  Scenario: Summary shown after human claims a Pung
    Given the game is set up with a pending Pung claim via the test hook
    When I click the Pung button
    Then the action summary reads "You claimed a Pung"

  Scenario: Summary shown after human claims a Chow
    Given the game is set up with a pending Chow claim via the test hook
    When I click the Chow button
    Then the action summary reads "You claimed a Chow"