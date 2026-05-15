Feature: Remaining tile count

  # Story 12: Display remaining tile count in the wall

  Scenario: The remaining tile count is shown at game start
    Given I open the game
    Then I see the remaining tile count as 83

  Scenario: The count decreases after NPCs take their turns
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then I see the remaining tile count as 80

  Scenario: The count decreases further after the human player draws
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then I see the remaining tile count as 79

  # Story 78: tile count decreases in real time during the deal animation

  Scenario: Tile count starts at the full wall count before any tiles are dealt
    Given the game page loads with a slow deal animation
    Then I see the remaining tile count as 136

  Scenario: Tile count decreases in real time as tiles are dealt
    Given the game page loads with a slow deal animation
    When the dealing advances to step 20
    Then I see the remaining tile count as 116

  # Story 79: Tooltip on the tile count showing "N tiles remaining on the wall"

  Scenario: Tile count shows a tooltip with the number of remaining wall tiles
    Given I open the game
    Then the tile count shows the tooltip "83 tiles remaining on the wall"

  Scenario: Tooltip updates after tiles are drawn
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then the tile count shows the tooltip "79 tiles remaining on the wall"