Feature: Game Board
  As a player
  I want to see the game board
  So that I can play Mahjong

  # Story 5: Display human player's tiles face-up at the bottom; all other players' tiles face-down on their sides

  Scenario: Game board is displayed on load
    Given I open the game
    Then I see the game board

  Scenario: Human player's hand is shown face-up at the bottom
    Given I open the game
    Then I see 14 face-up tiles in the human player's area
    And each face-up tile shows its actual face image

  Scenario: NPC players' hands are shown face-down
    Given I open the game
    Then I see 13 face-down tiles for each NPC player
    And each face-down tile shows the back image

  Scenario: The wall is visible on the board
    Given I open the game
    Then I see the wall on the board
    And the wall shows 83 face-down tiles

  # Story 6: Display the wall as a four-sided rectangle with empty slots

  Scenario: Wall is structured as four sides of 17 stacks
    Given I open the game
    Then the wall has 4 sides
    And each side has 17 stack positions

  Scenario: Dealt tiles are shown as empty slots in the wall
    Given I open the game
    Then the wall has empty stack positions where tiles were dealt