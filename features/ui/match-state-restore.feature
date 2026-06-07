Feature: A saved in-progress match is restored when the game is reopened

  # Story 145: when the page is reloaded, the match saved automatically by
  # story 144 is restored — the human player's hand, declared sets and discard
  # pile, the action log, the current round and dealer, and the running session
  # scores — so the player can resume exactly where they left off.

  Background:
    Given I open the game

  Scenario: The human player's hand and discard pile are restored after reload
    Given the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the saved match state in browser storage shows 1 tile in the human discard pile
    When I reload the page
    Then I see 13 face-up tiles in the human player's area
    And the human player's discard pile shows 1 tile

  Scenario: The human player's declared sets are restored after reload
    Given the human player has four declared Pungs via the test hook
    When I reload the page
    Then I see 4 declared sets in the human player's meld area

  Scenario: The action log is restored after reload
    Given the game is set up for safe discards via the test hook
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the saved match state in browser storage action log contains "discarded"
    When I reload the page
    Then the action log contains "discarded"

  Scenario: The current round and dealer position are restored after reload
    Given the East Round last deal is set up via the test hook
    When I reload the page
    Then the deal position indicator shows "4th"

  Scenario: The running session scores are restored after reload
    Given the session scores are set to fixed test values via the test hook
    When I reload the page
    Then the session score shown for "East" is 10
    And the session score shown for "South" is -4
    And the session score shown for "West" is 6
    And the session score shown for "North" is -12

  Scenario: Reloading does not replay the dealer's pre-human NPC turn sequence
    # Bug: reloading a restored match where an NPC dealt first used to re-run
    # the post-deal NPC turn queue and re-append the "dealt tiles" log entry on
    # every reload — letting NPCs draw and discard repeatedly (even win) without
    # the human ever taking a turn.
    Given the initial dealer is NPC South via the test hook
    And the NPC discard piles together show 3 tiles
    And I see the Draw button
    And I record the action log entry count
    When I reload the page
    Then I see the Draw button
    And the NPC discard piles together show 3 tiles
    And the action log entry count is unchanged
    When I reload the page
    Then I see the Draw button
    And the NPC discard piles together show 3 tiles
    And the action log entry count is unchanged
