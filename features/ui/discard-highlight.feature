Feature: Highlight last discarded tile

  # Story 39: Highlight the most recently discarded tile in any player's discard pile

  Scenario: Exactly one discarded tile is highlighted after the human discards
    Given I open the game
    When I click on tile 0 in the human player's area
    And I click the Discard button
    Then exactly one discarded tile is highlighted across all piles

  Scenario: After NPCs have taken their turns the highlight moves to an NPC pile
    Given I open the game
    When I click on tile 0 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then exactly one discarded tile is highlighted across all piles

  Scenario: No tile is highlighted at game start
    Given I open the game
    Then no discarded tile is highlighted

  Scenario: The NPC discard highlight clears when the human player draws a tile
    Given I open the game
    When I click on tile 0 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    And I click the Draw button
    Then no discarded tile is highlighted