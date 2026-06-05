Feature: Tablet Portrait Layout
  As a player on a tablet in portrait mode
  I want the layout to adapt so the board fits without horizontal scrolling
  So that I can play comfortably without zooming or side-scrolling

  # Story 137: 768 px–1023 px viewport width; action log stacks below the board.

  Background:
    Given I am on a tablet in portrait mode
    And I open the game

  Scenario: The board does not overflow horizontally on a portrait tablet
    Then the page has no horizontal scroll

  Scenario: The full "around the table" board is visible on a portrait tablet
    Then the wall display is visible on screen
    And the top NPC player area is visible on screen

  Scenario: The action log is visible and stacked below the board on a portrait tablet
    Then the action log is visible on screen
    And the action log is not positioned beside the board