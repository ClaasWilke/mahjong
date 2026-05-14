Feature: Tightened side NPC layout

  # Story 57: move left and right NPC player areas closer to the board to tighten the layout.
  # The South NPC column (left of wall) and North NPC column (right of wall) should sit
  # directly beside the wall with only the grid gap between them, not a large blank margin.

  Background:
    Given I open the game

  Scenario: The South NPC area sits directly beside the wall on the left
    Then the South NPC area is directly adjacent to the wall

  Scenario: The North NPC area sits directly beside the wall on the right
    Then the North NPC area is directly adjacent to the wall