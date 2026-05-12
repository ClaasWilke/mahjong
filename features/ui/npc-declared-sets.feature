Feature: NPC declared sets are shown face-up

  # Story 43: Display NPC declared sets (claimed Pungs) face-up next to their hand
  # so that the human player can track what sets other players have collected.

  Background:
    Given I open the game

  Scenario: NPC with a declared Pung shows three face-up tiles
    Given NPC1 has a declared Pung of "Bamboo 1"
    Then NPC1's declared sets area contains 3 face-up tiles

  Scenario: NPC without any declared set shows no declared tiles
    Then NPC1's declared sets area is empty

  Scenario: Multiple NPCs can each have their own declared sets
    Given NPC1 has a declared Pung of "Bamboo 1"
    And NPC2 has a declared Pung of "Circles 5"
    Then NPC1's declared sets area contains 3 face-up tiles
    And NPC2's declared sets area contains 3 face-up tiles