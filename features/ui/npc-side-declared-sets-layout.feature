Feature: NPC side player declared sets vertical orientation

  # Story 53: tiles within a declared set for South and North NPC players
  # stack vertically (top-to-bottom) to match the side-player hand orientation.

  Scenario: South NPC (left) declared set tiles are stacked vertically
    Given I open the game
    And NPC1 has a declared Pung of "Bamboo 1"
    Then the NPC South declared set tiles are arranged vertically

  Scenario: North NPC (right) declared set tiles are stacked vertically
    Given I open the game
    And NPC3 has a declared Pung of "Bamboo 1"
    Then the NPC North declared set tiles are arranged vertically

  Scenario: West NPC (top) declared set tiles remain horizontal
    Given I open the game
    And NPC2 has a declared Pung of "Bamboo 1"
    Then the NPC West declared set tiles are arranged horizontally