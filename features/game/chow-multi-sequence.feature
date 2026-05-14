Feature: Chow claim — multiple valid sequences

  # Story 68: when multiple Chow sequences are possible, the player chooses which to form.
  #
  # Example: hand contains m3, m5, m6 and North discards m4 →
  #   sequence 0: m3-m4-m5  (discard in the middle)
  #   sequence 1: m4-m5-m6  (discard at the start)
  #
  # Tile notation: b1–b9 bamboo, c1–c9 circles, m1–m9 characters
  #   we/ws/ww/wn winds, dg/dr/dw dragons

  Background:
    Given a match is started

  Scenario: Two sequences are available when the hand contains tiles for both
    Given the human player's hand is "m3 m5 m6 b1 b2 b3 b4 b5 b6 b7 b8 b9 dr"
    And NPC "North" has discarded "m4"
    Then the human player has 2 available Chow sequences

  Scenario: Claiming the first sequence (index 0) forms the lower sequence
    Given the human player's hand is "m3 m5 m6 b1 b2 b3 b4 b5 b6 b7 b8 b9 dr"
    And NPC "North" has discarded "m4"
    When the human player claims Chow sequence 0
    Then the human player's first declared set contains tiles "m3 m4 m5"

  Scenario: Claiming the second sequence (index 1) forms the upper sequence
    Given the human player's hand is "m3 m5 m6 b1 b2 b3 b4 b5 b6 b7 b8 b9 dr"
    And NPC "North" has discarded "m4"
    When the human player claims Chow sequence 1
    Then the human player's first declared set contains tiles "m4 m5 m6"

  Scenario: Only one sequence available when hand only contains tiles for one
    Given the human player's hand is "m5 m6 b1 b2 b3 b4 b5 b6 b7 b8 b9 dr dr"
    And NPC "North" has discarded "m4"
    Then the human player has 1 available Chow sequences