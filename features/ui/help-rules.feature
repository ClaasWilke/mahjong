Feature: Help menu and Rules page

  # Story 71: A "Help" menu in the app header gives the player access to the
  # Rules page at any point during a match.
  # Story 72: The Rules page explains base Mahjong rules with illustrative
  # tile examples.
  # Story 73: Closing the Rules page returns to the exact match state the
  # player left, without losing any progress.

  Background:
    Given I open the game

  # ── Story 71: Help menu ───────────────────────────────────────────────────

  Scenario: The app header contains a "Help" menu button
    Then I see a "Help" menu button in the header

  Scenario: Clicking "Help" opens a dropdown with a "Rules" entry
    When I open the Help menu
    Then the Help menu contains a "Rules" entry

  Scenario: Clicking "Rules" opens the rules page
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page is visible

  Scenario: The rules page is accessible while a game is in progress
    Given the game is set up for safe discards via the test hook
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page is visible

  # ── Story 72: Rules page content ─────────────────────────────────────────

  Scenario: The rules page has a section on tile types
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Tile Types" section

  Scenario: The rules page has a section on turn flow
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Turn Flow" section

  Scenario: The rules page has a section on claiming discards
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Claiming Discards" section

  Scenario: The rules page has a section on winning
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Winning" section

  Scenario: The rules page has a section on scoring
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Scoring" section

  Scenario: The rules page has a section on the session structure
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Session Structure" section

  Scenario: The rules page shows illustrative tile images
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains tile images

  # ── Story 73: Close and return to match ──────────────────────────────────

  Scenario: The rules page has a close button
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page has a close button

  Scenario: Closing the rules page hides it
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    And I close the rules page
    Then the rules page is not visible

  # ── Story 132: Bonus Tiles section ──────────────────────────────────────────

  Scenario: The rules page has a section on bonus tiles
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    Then the rules page contains a "Bonus Tiles" section

  # ── Story 73: Close and return to match (continued) ──────────────────────────

  Scenario: Closing the rules page returns to the match in progress
    Given the game is set up for safe discards via the test hook
    When I open the Help menu
    And I click the "Rules" entry in the Help menu
    And I close the rules page
    Then the rules page is not visible
    And I see the game board