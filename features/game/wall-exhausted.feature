Feature: Wall exhausted draw

  # Story 13: End the match in a draw when the wall is exhausted

  Background:
    Given a match is started

  Scenario: Match status is "playing" at game start
    Then the match status is "playing"

  Scenario: Match ends in draw when human player draws from an empty wall
    Given the wall has no tiles remaining
    When the human player draws from the wall
    Then the match status is "draw"

  Scenario: Match ends in draw when an NPC tries to draw from an empty wall
    Given the wall has no tiles remaining
    When NPC "South" takes a turn
    Then the match status is "draw"

  Scenario: NPC turn with a single tile ends the match immediately after drawing
    Given only one tile remains in the wall
    When NPC "South" takes a turn
    Then the match status is "draw"
    And the wall is empty

  Scenario: Match status remains "playing" when tiles are still available
    Given one tile has been removed from the human player's hand
    When the human player draws from the wall
    Then the match status is "playing"