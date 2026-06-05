Feature: Tablet Landscape and Desktop Layout
  As a player on a tablet in landscape mode or desktop
  I want the original "around the table" layout to be preserved
  So that I have the full game view with all areas visible side by side

  # Story 138: ≥ 1024 px viewport width — desktop and landscape tablet.

  Background:
    Given I open the game

  Scenario: Desktop layout has no horizontal scroll
    Given I am on a desktop-sized screen
    Then the page has no horizontal scroll

  Scenario: Tablet landscape layout has no horizontal scroll
    Given I am on a tablet in landscape mode
    Then the page has no horizontal scroll

  Scenario: The wall and top NPC are visible on desktop
    Given I am on a desktop-sized screen
    Then the wall display is visible on screen
    And the top NPC player area is visible on screen

  Scenario: The wall and top NPC are visible on tablet landscape
    Given I am on a tablet in landscape mode
    Then the wall display is visible on screen
    And the top NPC player area is visible on screen

  Scenario: The action log is beside the board on desktop
    Given I am on a desktop-sized screen
    Then the action log is visible on screen
    And the action log is positioned beside the board

  Scenario: The action log is beside the board on tablet landscape
    Given I am on a tablet in landscape mode
    Then the action log is visible on screen
    And the action log is positioned beside the board

  Scenario: Mobile-only elements are hidden on desktop
    Given I am on a desktop-sized screen
    Then the mobile NPC strips are not visible

  Scenario: Mobile-only elements are hidden on tablet landscape
    Given I am on a tablet in landscape mode
    Then the mobile NPC strips are not visible