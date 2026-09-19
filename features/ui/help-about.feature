Feature: About dialog in the Help menu

  # Story 112: An "About" entry in the Help menu opens a small dialog showing
  # the app name, version, and author so the player knows what they are playing.

  Background:
    Given I open the game

  Scenario: The Help menu contains an "About" entry
    When I open the Help menu
    Then the Help menu contains a "About" entry

  Scenario: Clicking "About" opens the about dialog
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog is visible

  Scenario: The about dialog shows the app name
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog contains the text "Mahjong"

  Scenario: The about dialog shows the version number
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog shows the current app version

  Scenario: The about dialog shows the author
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog shows the author "Claas Wilke"

  Scenario: The about dialog shows a GitHub link for feedback and issues
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog shows a GitHub link to "https://github.com/ClaasWilke/mahjong/issues"

  Scenario: The about dialog has a close button
    When I open the Help menu
    And I click the "About" entry in the Help menu
    Then the about dialog has a close button

  Scenario: Closing the about dialog hides it
    When I open the Help menu
    And I click the "About" entry in the Help menu
    And I close the about dialog
    Then the about dialog is not visible
    And I see the game board