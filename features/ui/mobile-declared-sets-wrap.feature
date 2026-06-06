Feature: Human declared sets wrap to multiple rows on mobile

  # Story 142: With many declared sets the declared-sets area must wrap to a
  # second row on phone screens so no row is left with only 1–2 tiles.

  Background:
    Given I open the game
    And I am on a phone-sized screen

  Scenario: With four declared sets the declared-sets area does not overflow horizontally
    Given the human player has four declared Pungs via the test hook
    Then the declared sets area does not overflow the viewport horizontally

  Scenario: With four declared sets the sets are distributed across more than one row
    Given the human player has four declared Pungs via the test hook
    Then the declared sets span more than one visual row