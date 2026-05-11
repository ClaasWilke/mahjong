Feature: Game Board
  As a player
  I want to see the game board
  So that I can play Mahjong

  # Story 5: Display human player's tiles face-up, others face-down

  Scenario: Game board is displayed on load
    Given I open the game
    Then I see the game board