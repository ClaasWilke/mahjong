Feature: Action log correctness when an NPC claims a Pung on the human's discard

  # Story 70: Two action log bugs in the NPC-claim-on-human-discard path:
  # 1. The human's discard entry was corrupted (showed a stale NPC discard instead)
  # 2. A spurious "NPC1 drew a tile" entry appeared before the NPC's post-claim discard

  Background:
    Given I open the game
    And the game is set up for an NPC Pung claim via the test hook

  Scenario: The human's discard appears in the action log when an NPC claims a Pung
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log contains "You discarded"

  Scenario: The human's discard entry appears before the NPC Pung claim in the action log
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then in the action log "You discarded" appears before "NPC1 claimed a Pung"

  Scenario: No spurious NPC draw entry appears between the Pung claim and the NPC's discard
    When I click on tile 1 in the human player's area
    And I click the Discard button
    Then the action log entry following "NPC1 claimed a Pung" is "NPC1 discarded"