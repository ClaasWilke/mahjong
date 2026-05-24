Feature: Bonus Tiles — Settings toggle

  # (S130) The Settings menu exposes a "Bonus Tiles" toggle.
  # When off (the default), the game uses the standard 136-tile set (17 stacks per side).
  # When on, the game uses the extended 144-tile set (18 stacks per side).
  # The setting persists across matches within the same session.

  Background:
    Given the application is open

  Scenario: Settings menu shows a Bonus Tiles toggle that is off by default
    When the user opens the Settings menu
    Then a "Bonus Tiles" toggle is visible in the Settings menu
    And the "Bonus Tiles" toggle is off

  Scenario: Enabling Bonus Tiles and starting a new match uses an 18-stack wall
    When the user opens the Settings menu
    And the user enables the "Bonus Tiles" toggle
    And the user starts a new match
    Then the wall displays 18 stacks per side

  Scenario: Disabling Bonus Tiles returns to a 17-stack wall
    When the user opens the Settings menu
    And the user enables the "Bonus Tiles" toggle
    And the user starts a new match
    When the user opens the Settings menu
    And the user disables the "Bonus Tiles" toggle
    And the user starts a new match
    Then the wall displays 17 stacks per side