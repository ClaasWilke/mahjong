Feature: Concealed Kong UI

  # Story 24: Human player declares a Concealed Kong from four in-hand tiles; draw replacement tile

  Scenario: A Concealed Kong button appears when the player holds four identical tiles
    Given I open the game
    And the game is set up for a Concealed Kong via the test hook
    Then I see the Concealed Kong button

  Scenario: After declaring a Concealed Kong the declared set is shown in the player area
    Given I open the game
    And the game is set up for a Concealed Kong via the test hook
    When I click the Concealed Kong button
    Then I see 1 declared set in the human player's meld area

  Scenario: After declaring a Concealed Kong the Discard button is available
    Given I open the game
    And the game is set up for a Concealed Kong via the test hook
    When I click the Concealed Kong button
    Then I see the Discard button

  Scenario: The two middle tiles of a declared Concealed Kong are face-down
    Given I open the game
    And the game is set up for a Concealed Kong via the test hook
    When I click the Concealed Kong button
    Then the declared Concealed Kong has 2 face-down tiles