Feature: Mobile NPC Strip — Dealer Indicator and Session Score
  As a player on a phone
  I want to see which NPC is dealing and each NPC's running score in the player summary strip
  So that I can follow the game state without leaving the mobile view

  # Story 140: dealer indicator + session score on mobile NPC strips.

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: Each NPC strip shows its running session score
    Then the mobile NPC strip for "south" shows a session score
    And the mobile NPC strip for "west" shows a session score
    And the mobile NPC strip for "north" shows a session score

  Scenario: The NPC strip of the current dealer shows a dealer indicator
    Given the initial dealer is NPC South via the test hook
    Then the mobile NPC strip for "south" shows a dealer indicator
    And the mobile NPC strip for "west" does not show a dealer indicator
    And the mobile NPC strip for "north" does not show a dealer indicator

  Scenario: No NPC strip shows a dealer indicator when the human player is dealer
    Given the initial dealer is the human player via the test hook
    Then the mobile NPC strip for "south" does not show a dealer indicator
    And the mobile NPC strip for "west" does not show a dealer indicator
    And the mobile NPC strip for "north" does not show a dealer indicator
