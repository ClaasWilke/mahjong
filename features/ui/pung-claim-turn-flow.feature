Feature: Turn flow after human claims a Pung or Chow

  # Story 62: after the human player claims a Pung or Chow and discards, the turn must
  # pass to the NPCs before the human can draw again.

  Background:
    Given I open the game

  Scenario: NPCs take their turns after the human claims a Pung on the last NPC's discard
    Given the game is set up for a human Pung claim on the last NPC's discard via the test hook
    When I click the Pung button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the NPC discard piles together show 3 tiles

  Scenario: Draw button appears only after NPCs have taken their turns (Pung)
    Given the game is set up for a human Pung claim on the last NPC's discard via the test hook
    When I click the Pung button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button

  Scenario: NPCs take their turns after the human claims a Chow on the last NPC's discard
    Given the game is set up for a human Chow claim on the last NPC's discard via the test hook
    When I click the Chow button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the NPC discard piles together show 3 tiles

  Scenario: Draw button appears only after NPCs have taken their turns (Chow)
    Given the game is set up for a human Chow claim on the last NPC's discard via the test hook
    When I click the Chow button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    And I skip any pending claims
    Then I see the Draw button

  # Story 90: after claiming a mid-queue NPC's discard, NPC turns restart from NPC1

  Scenario: All NPCs take turns after the human claims a Pung on a mid-queue NPC's discard
    Given the game is set up for a human Pung claim on a mid-queue NPC's discard via the test hook
    When I click the Pung button
    And I click on tile 1 in the human player's area
    And I click the Discard button
    Then the NPC discard piles together show 3 tiles