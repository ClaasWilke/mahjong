Feature: Chow claim UI

  # Story 19: Human player claims the left-hand neighbor's discard to complete a Chow

  Scenario: A Chow button appears when South discards a claimable tile
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    Then I see the Chow button

  Scenario: A Skip button appears alongside the Chow button
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    Then I see the Skip button

  Scenario: After claiming a Chow the declared set is shown in the player area
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    When I click the Chow button
    Then I see 1 declared set in the human player's meld area

  Scenario: After claiming a Chow the Discard button is available
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    When I click the Chow button
    Then I see the Discard button

  Scenario: After clicking Skip the Chow and Skip buttons disappear
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    When I click the Skip button
    Then the Chow button is not visible
    And the Skip button is not visible

  Scenario: The tiles in a declared Chow are shown face-up
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    When I click the Chow button
    Then all tiles in the human player's meld area are face-up

  Scenario: Declared Chow tiles cannot be selected for discard
    Given I open the game
    And the game is set up with a pending Chow claim via the test hook
    When I click the Chow button
    Then the human player has 11 selectable tiles in hand