Feature: Bonus tile scoring

  # Story 131: Bonus tiles score +1 pt each; "own" bonus tiles (number matches seat position 1–4) score +2 pts

  Background:
    Given my seat wind is "east" and the prevailing wind is "east"

  Scenario: A non-own flower tile scores 1 point
    Given I revealed the bonus tile "Orchid"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Flower: Orchid: 1 pts"
    And the total is 9

  Scenario: An own flower tile scores 2 points
    # East seat = position 1; Plum has number 1 → own tile
    Given I revealed the bonus tile "Plum"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Own Flower: Plum: 2 pts"
    And the total is 10

  Scenario: A non-own season tile scores 1 point
    Given I revealed the bonus tile "Autumn"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Season: Autumn: 1 pts"
    And the total is 9

  Scenario: An own season tile scores 2 points
    # East seat = position 1; Spring has number 1 → own tile
    Given I revealed the bonus tile "Spring"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Own Season: Spring: 2 pts"
    And the total is 10

  Scenario: Multiple bonus tiles accumulate correctly
    Given I revealed the bonus tile "Orchid"
    And I revealed the bonus tile "Spring"
    And I revealed the bonus tile "Bamboo"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Flower: Orchid: 1 pts"
    Then the breakdown contains "Own Season: Spring: 2 pts"
    Then the breakdown contains "Flower: Bamboo: 1 pts"
    And the total is 12

  Scenario: No bonus tiles add no bonus lines
    When I calculate the score for a hand with no declared sets
    Then the breakdown has 1 line
    And the total is 8

  Scenario: Own season for South seat scores 2 points
    Given my seat wind is "south" and the prevailing wind is "east"
    And I revealed the bonus tile "Summer"
    When I calculate the score for a hand with no declared sets
    Then the breakdown contains "Own Season: Summer: 2 pts"
    And the total is 10