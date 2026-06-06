Feature: Mobile NPC Strips
  As a player on a phone
  I want to see each NPC's tile count and declared sets in a compact strip
  So that I can read the game state at a glance without the full desktop layout

  # Story 135: Three compact NPC strips visible above the discard area on a phone

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: Three NPC strips are visible on a phone
    Then I see 3 mobile NPC strips on screen

  Scenario: Each NPC strip shows the player's name
    Then each mobile NPC strip shows a player name

  Scenario: Each NPC strip shows face-down tile images for the concealed hand
    Then each mobile NPC strip shows face-down tile images

  Scenario: NPC strips do not cause horizontal overflow
    Then the page has no horizontal scroll

  Scenario: Each NPC strip contains a declared-sets area
    Then each mobile NPC strip has a declared sets container