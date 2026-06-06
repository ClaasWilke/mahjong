Feature: NPC declared sets and concealed tiles are vertically aligned in the mobile strip

  # Story 143: In the mobile NPC strip the .npc-declared-set global rule adds
  # 2px padding, making declared-set tiles taller than the face-down hand tiles.
  # Both groups must share the same top edge.

  Background:
    Given I open the game
    And I am on a phone-sized screen

  Scenario: NPC declared set tiles and face-down hand tiles share the same top edge
    Given NPC1 has a declared Pung of "bamboo 1"
    Then in the NPC south mobile strip the declared set tiles and face-down tiles are vertically aligned
