Feature: Promoted Kong UI

  # Story 25: Human player upgrades a declared Pung to a Promoted Kong on drawing the fourth tile

  Scenario: A Promoted Kong button appears when the player draws the 4th tile of a declared Pung
    Given I open the game
    And the game is set up for a Promoted Kong via the test hook
    Then I see the Promoted Kong button

  Scenario: After declaring a Promoted Kong the declared set shows 4 tiles in the meld area
    Given I open the game
    And the game is set up for a Promoted Kong via the test hook
    When I click the Promoted Kong button
    Then I see 1 declared set in the human player's meld area

  Scenario: After declaring a Promoted Kong the Discard button is available
    Given I open the game
    And the game is set up for a Promoted Kong via the test hook
    When I click the Promoted Kong button
    Then I see the Discard button

  Scenario: The tiles of a Promoted Kong are all face-up
    Given I open the game
    And the game is set up for a Promoted Kong via the test hook
    When I click the Promoted Kong button
    Then the declared Promoted Kong has 0 face-down tiles

  Scenario: After declaring a Promoted Kong the replacement tile is highlighted
    Given I open the game
    And the game is set up for a Promoted Kong via the test hook
    When I click the Promoted Kong button
    Then the drawn tile in the human player's area is highlighted