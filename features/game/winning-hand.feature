Feature: Winning hand detection

  # Story 14: Detect a winning hand: 4 sets (sequences or triplets) + 1 pair
  #
  # Tile notation used in this file:
  #   b1–b9  bamboo 1–9     c1–c9  circles 1–9     m1–m9  characters 1–9
  #   we/ws/ww/wn  east/south/west/north wind
  #   dg/dr/dw    green/red/white dragon

  Scenario: Four sequences and a pair is a winning hand
    Given a hand: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4 c4"
    Then the hand is a winning hand

  Scenario: Four triplets and a pair is a winning hand
    Given a hand: "b1 b1 b1 c2 c2 c2 m3 m3 m3 we we we dg dg"
    Then the hand is a winning hand

  Scenario: Mixed sequences and triplets with an honor pair is a winning hand
    Given a hand: "b1 b2 b3 c4 c4 c4 m5 m6 m7 we we we dg dg"
    Then the hand is a winning hand

  Scenario: All honor tile triplets with an honor pair is a winning hand
    Given a hand: "we we we ws ws ws ww ww ww wn wn wn dg dg"
    Then the hand is a winning hand

  Scenario: The pair can be any tile type
    Given a hand: "b1 b1 b2 b3 b4 c2 c3 c4 m5 m6 m7 dg dg dg"
    Then the hand is a winning hand

  Scenario: Sequences do not wrap around suit values
    Given a hand: "b7 b8 b9 b1 b2 b3 b4 b5 b6 c1 c2 c3 c4 c4"
    Then the hand is a winning hand

  Scenario: 13 tiles is not a winning hand
    Given a hand: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    Then the hand is not a winning hand

  Scenario: 14 tiles that cannot be decomposed is not a winning hand
    Given a hand: "b1 b2 b4 b5 b7 b8 c1 c2 c4 c5 c7 c8 m1 m2"
    Then the hand is not a winning hand

  Scenario: Honor tiles cannot form sequences so three different winds is not a meld
    Given a hand: "we ws ww c1 c2 c3 c4 c5 c6 c7 c8 c9 dg dg"
    Then the hand is not a winning hand

  Scenario: A hand with no pair is not a winning hand
    Given a hand: "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 m1 m2"
    Then the hand is not a winning hand