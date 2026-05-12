Feature: Mahjong on discard UI

  # Story 20: Human player declares Mahjong on another player's discard

  Scenario: A Mahjong button appears when a pending discard completes the human's winning hand
    Given I open the game
    And the game is set up with a pending Mahjong-on-discard claim via the test hook
    Then I see the Mahjong button

  Scenario: A Skip button appears alongside the Mahjong button for a discard claim
    Given I open the game
    And the game is set up with a pending Mahjong-on-discard claim via the test hook
    Then I see the Skip button

  Scenario: Clicking Mahjong on a discard shows a win banner
    Given I open the game
    And the game is set up with a pending Mahjong-on-discard claim via the test hook
    When I click the Mahjong button
    Then I see a win banner

  Scenario: After clicking Mahjong on a discard the action buttons are hidden
    Given I open the game
    And the game is set up with a pending Mahjong-on-discard claim via the test hook
    When I click the Mahjong button
    Then the Mahjong button is not visible
    And the Skip button is not visible

  Scenario: After clicking Skip the Mahjong button for a discard claim disappears
    Given I open the game
    And the game is set up with a pending Mahjong-on-discard claim via the test hook
    When I click the Skip button
    Then the Mahjong button is not visible
    And the Skip button is not visible