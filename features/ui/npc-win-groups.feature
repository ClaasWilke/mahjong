Feature: NPC winning hand grouped by sets

  # Story 84: NPC winning tiles grouped so the winning structure is clear at a glance

  Scenario: NPC winning hand is split into set groups
    Given I open the game
    And the game is set up so an NPC can win on the human's discard via the test hook
    When I click on tile 0 in the human player's area
    And I click the Discard button
    Then the winning NPC's concealed hand is shown in 5 groups

  # Story 88: Fix — side NPC winning hand groups display tiles vertically

  Scenario: Left-side NPC winning hand groups stack tiles vertically
    Given I open the game
    And NPC South has won via the test hook
    Then the tiles within the first winning hand group are stacked vertically

  Scenario: Right-side NPC winning hand groups stack tiles vertically
    Given I open the game
    And NPC North has won via the test hook
    Then the tiles within the first winning hand group are stacked vertically

  Scenario: Top NPC winning hand groups arrange tiles horizontally
    Given I open the game
    And NPC West has won via the test hook
    Then the tiles within the first winning hand group are arranged horizontally