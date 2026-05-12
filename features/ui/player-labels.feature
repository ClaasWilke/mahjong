Feature: Player name and wind direction labels

  Each player area displays a label with the player's name and their wind direction so
  the human player can tell who is who at a glance.

  Background:
    Given I open the game

  Scenario Outline: Each player area shows a name and wind direction
    Then I can see the player label for wind "<wind>" displaying the name "<name>"

    Examples:
      | wind  | name |
      | East  | You  |
      | South | NPC1 |
      | West  | NPC2 |
      | North | NPC3 |