Feature: Dialogs Readable on Small Screens
  As a player on a phone
  I want dialogs and overlays to be readable and scrollable
  So that I can view scores, rules, and game information without content being cut off

  # Story 139: all dialogs fit within the phone viewport (390px) and scrollable where needed.

  Background:
    Given I am on a phone-sized screen
    And I open the game

  Scenario: The rules page fits within the phone viewport
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page is visible
    And the rules page fits within the viewport

  Scenario: The rules page body is scrollable
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page body is scrollable

  Scenario: The about dialog fits within the phone viewport
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog is visible
    And the about dialog fits within the viewport

  Scenario: The score dialog fits within the phone viewport
    Given the human player has been given a winning hand via the test hook
    When I click the Mahjong button
    And I click "Score Breakdown"
    Then the score dialog fits within the viewport

  Scenario: The detailed score dialog fits within the phone viewport
    When I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score dialog is visible
    And the detailed score dialog fits within the viewport