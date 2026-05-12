Feature: Chow claim

  # Story 19: Human player claims the left-hand neighbor's discard to complete a Chow (sequence)
  # Classical rule: a Chow can only be claimed from the player whose discard immediately
  # precedes the human's draw turn, which is North (NPC index 3).
  # Only suit tiles (bamboo, circles, characters) can form sequences.
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Human can claim a Chow when holding two tiles that complete a sequence
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    And NPC "North" has discarded "c4"
    Then the human player can claim a Chow

  Scenario: Human cannot claim a Chow from South (only North is claimable)
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    And NPC "South" has discarded "c4"
    Then the human player cannot claim a Chow

  Scenario: Human cannot claim a Chow with no matching sequence tiles in hand
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 dg dg dr dr"
    And NPC "North" has discarded "c4"
    Then the human player cannot claim a Chow

  Scenario: Human cannot claim a Chow from a wind or dragon discard
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 we ws ww wn"
    And NPC "North" has discarded "we"
    Then the human player cannot claim a Chow

  Scenario: Human cannot claim a Chow when there is no pending discard
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    Then the human player cannot claim a Chow

  Scenario: After claiming a Chow the concealed hand has 2 fewer tiles
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    And NPC "North" has discarded "c4"
    When the human player claims the Chow
    Then the human player has 11 tiles in hand

  Scenario: After claiming a Chow one declared set of 3 tiles is recorded
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    And NPC "North" has discarded "c4"
    When the human player claims the Chow
    Then the human player has 1 declared set of 3 tiles

  Scenario: After claiming a Chow the NPC's discard pile loses the claimed tile
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 c2 c3 dg dg dr dr"
    And NPC "North" has discarded "c4"
    When the human player claims the Chow
    Then NPC "North"'s discard pile contains 0 tiles