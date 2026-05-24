Feature: Detailed Score dialog

  # Story 91: A "Detailed Score" entry in the Match menu opens a dialog showing
  # one row per completed game in the current session with each player's score,
  # and a totals row at the bottom.

  Background:
    Given I open the game

  Scenario: The Match menu contains a "Detailed Score" entry
    When I open the Match menu
    Then the Match menu contains a "Detailed Score" entry

  Scenario: Clicking "Detailed Score" opens a dialog
    When I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score dialog is visible

  Scenario: The Detailed Score dialog can be closed
    When I open the Match menu
    And I click the "Detailed Score" menu item
    And I close the Detailed Score dialog
    Then the Detailed Score dialog is not visible

  Scenario: Before any game is complete the table shows no rows
    When I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score table has 0 game rows

  Scenario: After one completed game the table shows one row with correct scores
    Given NPC South has won via the test hook
    When I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score table has 1 game rows
    And in game row 1 the score for wind "East" is -18
    And in game row 1 the score for wind "South" is 54

  Scenario: After two completed games the table shows two rows
    Given NPC South has won via the test hook
    When I start a new match
    And NPC South has won via the test hook
    And I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score table has 2 game rows

  Scenario: The totals row shows the running sum across all games
    Given NPC South has won via the test hook
    When I start a new match
    And NPC South has won via the test hook
    And I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score totals row shows -36 for wind "East"
    And the Detailed Score totals row shows 108 for wind "South"

  Scenario: After a drawn game the table shows one row with all-zero scores
    Given the wall has been exhausted via the test hook
    When I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score table has 1 game rows
    And in game row 1 the score for wind "East" is 0
    And in game row 1 the score for wind "South" is 0
    And in game row 1 the score for wind "West" is 0
    And in game row 1 the score for wind "North" is 0

  Scenario: A drawn game and a won game both appear as rows in the table
    Given NPC South has won via the test hook
    When I start a new match
    And the wall has been exhausted via the test hook
    And I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the Detailed Score table has 2 game rows

  # ── Story 127: dealer dot ─────────────────────────────────────────────────────

  # With dealer fixed to East (index 0), South wins game 1.
  # The deal passes to the next player: South (index 1) becomes dealer for game 2.
  # In game row 1 the East cell carries the dealer dot; South/West/North do not.

  Scenario: The dealer's cell in each game row shows a dot marker
    Given the initial dealer is the human player via the test hook
    And NPC South has won via the test hook
    When I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then in game row 1 the cell for wind "East" has the dealer dot
    And in game row 1 the cell for wind "South" does not have the dealer dot
    And in game row 1 the cell for wind "West" does not have the dealer dot
    And in game row 1 the cell for wind "North" does not have the dealer dot

  Scenario: The dealer dot moves to the correct column when the deal passes
    Given the initial dealer is the human player via the test hook
    And NPC South has won via the test hook
    When I start a new match
    And NPC South has won via the test hook
    And I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then in game row 1 the cell for wind "East" has the dealer dot
    And in game row 2 the cell for wind "South" has the dealer dot
    And in game row 2 the cell for wind "East" does not have the dealer dot

  Scenario: The dealer dot carries a tooltip explaining its meaning
    Given the initial dealer is the human player via the test hook
    And NPC South has won via the test hook
    When I start a new match
    And I open the Match menu
    And I click the "Detailed Score" menu item
    Then the dealer dot in game row 1 has the tooltip "Dealer in this game"