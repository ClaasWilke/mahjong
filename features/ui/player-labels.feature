Feature: Player name and wind direction labels

  Each player area displays a label with the player's name and their wind direction so
  the human player can tell who is who at a glance.

  Background:
    Given I open the game

  Scenario: Human player label shows their name and wind direction
    Then I can see the player label for wind "East" displaying the name "You"

  Scenario Outline: Each player label includes the wind direction
    Then the player label for wind "<wind>" includes the text "<wind>"

    Examples:
      | wind  |
      | South |
      | West  |
      | North |

  # Story 80: NPC players are assigned random names at session start
  Scenario: Each NPC player label shows a random name, not the default placeholder
    Then each NPC player label shows a name that is not "NPC1", "NPC2", or "NPC3"

  Scenario: All three NPC players have distinct names
    Then all three NPC player labels show different names