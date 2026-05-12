Feature: NPC win screen

  # Story 17: NPCs automatically declare Mahjong when they draw a winning tile

  Scenario: A win banner appears when NPC South wins
    Given I open the game
    And NPC South has won via the test hook
    Then I see a win banner

  Scenario: Action buttons are hidden when an NPC wins
    Given I open the game
    And NPC South has won via the test hook
    Then the Draw button is not visible
    And the Discard button is not visible
    And the Mahjong button is not visible

  Scenario: The winning NPC's hand is revealed face-up after declaring Mahjong
    Given I open the game
    And NPC South has won via the test hook
    Then I see the winning NPC's hand displayed with 14 face-up tiles