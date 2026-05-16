Feature: Non-interactive text shows the default cursor

  # Story 93: Suppress the text-selection beam cursor on non-interactive UI
  # elements so the app feels like a game, not a document.
  # Interactive elements (buttons, clickable tiles) retain cursor: pointer.

  Background:
    Given I open the game

  Scenario: The player label shows the default cursor
    Then the element "[data-testid='player-label'][data-wind='East']" has cursor "default"

  Scenario: The round indicator shows the default cursor
    Then the element "[data-testid='round-indicator']" has cursor "default"

  Scenario: The deal position indicator shows the default cursor
    Then the element "[data-testid='deal-position']" has cursor "default"

  Scenario: The action log shows the default cursor
    Then the element "[data-testid='action-log']" has cursor "default"

  Scenario: Buttons still show the pointer cursor
    Then the element "[data-testid='menu-button']" has cursor "pointer"