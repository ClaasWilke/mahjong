Feature: Discard piles

  # Story 10: Display each player's discard pile

  Scenario: All four discard pile areas are present at game start
    Given I open the game
    Then I see discard pile areas for all 4 players

  Scenario: All discard piles are empty at game start
    Given I open the game
    Then all discard piles are empty

  Scenario: A discarded tile appears in the human player's discard pile
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the human player's discard pile shows 1 tile

  Scenario: Multiple discards accumulate in the human player's discard pile
    Given I open the game
    And the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the human player's discard pile shows 2 tiles

  # Story 52: Fix – discard pile overflow layout for bottom and right-side players

  Scenario: Human player's discard pile overflow rows appear above the first row
    Given I open the game
    And the discard pile overflow layout is set up via the test hook
    Then the oldest tile in the human player's discard pile is below the newest tile

  Scenario: Right-side NPC player's discard pile overflow columns appear to the left of the first column
    Given I open the game
    And the discard pile overflow layout is set up via the test hook
    Then the oldest tile in the right-side NPC player's discard pile is to the right of the newest tile

  # Story 82: Top player fills right-to-left; right-side player fills bottom-to-top

  Scenario: Top NPC player's discard pile fills right-to-left
    Given I open the game
    And the NPC discard pile directions are set up via the test hook
    Then the oldest tile in the top NPC player's discard pile is to the right of the newest tile

  Scenario: Right-side NPC player's discard pile fills bottom-to-top
    Given I open the game
    And the NPC discard pile directions are set up via the test hook
    Then the oldest tile in the right-side NPC player's discard pile is below the newest tile