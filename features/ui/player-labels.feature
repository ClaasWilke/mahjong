Feature: Player name and wind direction labels

  Each player area displays a label with the player's name and their current seat wind
  so the human player can tell who is who at a glance.
  Seat winds rotate with the dealer: the dealer is always East for that game.

  Background:
    Given I open the game

  Scenario: When the human is the dealer all players show the expected seat winds
    Given the initial dealer is the human player via the test hook
    Then I can see the player label for wind "East" displaying the name "You"
    And the player label for wind "South" includes the text "South"
    And the player label for wind "West" includes the text "West"
    And the player label for wind "North" includes the text "North"

  # Story 80: NPC players are assigned random names at session start
  Scenario: Each NPC player label shows a random name, not the default placeholder
    Then each NPC player label shows a name that is not "NPC1", "NPC2", or "NPC3"

  Scenario: All three NPC players have distinct names
    Then all three NPC player labels show different names