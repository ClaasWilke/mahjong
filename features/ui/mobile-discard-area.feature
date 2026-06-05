Feature: Mobile Discard Area
  As a player on a phone
  I want to see the last discarded tile and a count of previous discards per player
  So that I can follow the game and tap to see the full discard history when I need it

  # Story 134: Compact discard summary with last-tile + count, plus a full-history overlay

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: The mobile discard summary is visible on a phone
    Then the mobile discard summary is visible within the viewport

  Scenario: The wall tile count is visible in the mobile discard summary
    Then the wall tile count is visible on screen

  Scenario: The discard summary does not cause horizontal overflow
    Then the page has no horizontal scroll

  Scenario: Tapping the discard summary opens the discard history overlay
    When I tap the mobile discard summary
    Then the discard history overlay is open

  Scenario: The discard history overlay shows all four players' discard sections
    When I tap the mobile discard summary
    Then the discard history overlay shows sections for all four players

  Scenario: The discard history overlay can be closed
    When I tap the mobile discard summary
    And I close the discard history overlay
    Then the discard history overlay is closed
