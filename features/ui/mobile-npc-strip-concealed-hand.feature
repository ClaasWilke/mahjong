Feature: Mobile NPC Strip — Concealed Tiles and Win Reveal
  As a player on a phone
  I want to see each NPC's concealed tiles as face-down images and bonus tiles
  And see the full hand revealed face-up when an NPC wins
  So that I can follow the game state on a small screen

  # Story 141: replace tile-count text with face-down images; reveal on win; show bonus tiles.

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: Each NPC strip shows face-down tile images for concealed tiles
    Then the mobile NPC strip for "south" shows face-down tile images
    And the mobile NPC strip for "west" shows face-down tile images
    And the mobile NPC strip for "north" shows face-down tile images

  Scenario: The tile count number is removed from the NPC strip
    Then the mobile NPC strip for "south" does not show the tile count number
    And the mobile NPC strip for "west" does not show the tile count number
    And the mobile NPC strip for "north" does not show the tile count number

  Scenario: When an NPC wins, their hand tiles in the strip are revealed face-up
    Given NPC South has won via the test hook
    Then the mobile NPC strip for "south" shows face-up tile images

  Scenario: When an NPC has a bonus tile it appears face-up in their strip
    Given NPC South has a revealed bonus tile via the test hook
    Then the mobile NPC strip for "south" shows a bonus tile