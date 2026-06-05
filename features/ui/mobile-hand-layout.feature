Feature: Mobile Hand Layout
  As a player on a phone
  I want to see and tap my hand tiles comfortably
  So that I can play without zooming or scrolling

  # Story 133: Player hand is visible and tappable on a phone screen

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: Game board does not overflow horizontally on a phone
    Then the page has no horizontal scroll

  Scenario: Player hand tiles are visible within the viewport
    Then the player hand is fully visible within the viewport

  Scenario: Player hand tiles are large enough to tap
    Then each tile in the player hand has a height of at least 44 pixels