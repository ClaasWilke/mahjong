Feature: Bonus tile display per player

  # (S132) When bonus tiles are enabled each player area shows a container for
  # their revealed flower and season tiles.  When bonus tiles are disabled the
  # containers are absent entirely.

  Background:
    Given the application is open

  Scenario: No bonus tile areas are shown when bonus tiles are disabled
    Then no bonus tile areas are visible on the board

  Scenario: All four players have a bonus tile area when bonus tiles are enabled
    When the user opens the Settings menu
    And the user enables the "Bonus Tiles" toggle
    And the user starts a new match
    Then all four players have a bonus tile area on the board