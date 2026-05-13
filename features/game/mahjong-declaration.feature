Feature: Mahjong self-draw declaration

  # Story 15: Human player can declare Mahjong on a self-draw win

  Background:
    Given a match is started

  Scenario: Human player can declare Mahjong when holding a winning 14-tile hand
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4 c4"
    Then the human player can declare Mahjong

  Scenario: Human player cannot declare Mahjong with only 13 tiles
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    Then the human player cannot declare Mahjong

  Scenario: Human player cannot declare Mahjong with a non-winning 14-tile hand
    Given the human player's hand is "b1 b2 b4 b5 b7 b8 c1 c2 c4 c5 c7 c8 m1 m2"
    Then the human player cannot declare Mahjong

  Scenario: Declaring Mahjong sets the match status to "win"
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4 c4"
    When the human player declares Mahjong
    Then the match status is "win"

  Scenario: Declaring Mahjong when not eligible leaves status as "playing"
    Given the human player's hand is "b1 b2 b3 b4 b5 b6 b7 b8 b9 c1 c2 c3 c4"
    When the human player declares Mahjong
    Then the match status is "playing"

  Scenario: Human player can declare Mahjong with a declared concealed Kong and matching melds
    Given the human player has a declared concealed Kong of "b1"
    And the human player has a declared Pung of "b2"
    And the human player's hand is "b3 b4 b5 c1 c1 c1 c2 c2"
    Then the human player can declare Mahjong

  Scenario: Declaring Mahjong with a declared Kong sets match status to "win"
    Given the human player has a declared concealed Kong of "b1"
    And the human player has a declared Pung of "b2"
    And the human player's hand is "b3 b4 b5 c1 c1 c1 c2 c2"
    When the human player declares Mahjong
    Then the match status is "win"