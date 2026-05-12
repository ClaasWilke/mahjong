Feature: Claim priority

  # Story 21: Claim priority: Mahjong > Pung/Kong > Chow

  Scenario: When Mahjong and Pung are both claimable, only Mahjong is offered
    Given I open the game
    And the game is set up where both Mahjong and Pung are claimable via the test hook
    Then I see the Mahjong button
    And the Pung button is not visible

  Scenario: Skip is still available when Mahjong suppresses Pung
    Given I open the game
    And the game is set up where both Mahjong and Pung are claimable via the test hook
    Then I see the Skip button

  Scenario: When Pung and Chow are both claimable, only Pung is offered
    Given I open the game
    And the game is set up where both Pung and Chow are claimable via the test hook
    Then I see the Pung button
    And the Chow button is not visible

  Scenario: Skip is still available when Pung suppresses Chow
    Given I open the game
    And the game is set up where both Pung and Chow are claimable via the test hook
    Then I see the Skip button