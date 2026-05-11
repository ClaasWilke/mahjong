Feature: Hand sorting

  # Story 7: Auto-sort the human player's hand by suit and value

  Scenario: Suit tiles are sorted by value within the same suit
    Given a hand of tiles:
      | tile     |
      | bamboo 3 |
      | bamboo 1 |
      | bamboo 9 |
      | bamboo 5 |
    When the hand is sorted
    Then the tiles appear in this order:
      | tile     |
      | bamboo 1 |
      | bamboo 3 |
      | bamboo 5 |
      | bamboo 9 |

  Scenario: Suit tiles are grouped by suit in the order bamboo, circles, characters
    Given a hand of tiles:
      | tile         |
      | characters 2 |
      | bamboo 5     |
      | circles 3    |
    When the hand is sorted
    Then the tiles appear in this order:
      | tile         |
      | bamboo 5     |
      | circles 3    |
      | characters 2 |

  Scenario: Wind tiles follow all suit tiles, sorted east then south then west then north
    Given a hand of tiles:
      | tile       |
      | north wind |
      | bamboo 7   |
      | east wind  |
      | south wind |
    When the hand is sorted
    Then the tiles appear in this order:
      | tile       |
      | bamboo 7   |
      | east wind  |
      | south wind |
      | north wind |

  Scenario: Dragon tiles follow all wind tiles, sorted green then red then white
    Given a hand of tiles:
      | tile         |
      | white dragon |
      | east wind    |
      | green dragon |
      | red dragon   |
    When the hand is sorted
    Then the tiles appear in this order:
      | tile         |
      | east wind    |
      | green dragon |
      | red dragon   |
      | white dragon |

  Scenario: A full 14-tile mixed hand is sorted correctly
    Given a hand of tiles:
      | tile         |
      | north wind   |
      | bamboo 3     |
      | green dragon |
      | circles 7    |
      | west wind    |
      | characters 1 |
      | bamboo 9     |
      | east wind    |
      | red dragon   |
      | circles 2    |
      | bamboo 1     |
      | white dragon |
      | characters 6 |
      | south wind   |
    When the hand is sorted
    Then the tiles appear in this order:
      | tile         |
      | bamboo 1     |
      | bamboo 3     |
      | bamboo 9     |
      | circles 2    |
      | circles 7    |
      | characters 1 |
      | characters 6 |
      | east wind    |
      | south wind   |
      | west wind    |
      | north wind   |
      | green dragon |
      | red dragon   |
      | white dragon |

  Scenario: Human player's hand is sorted at match start
    Given a match is started
    Then the dealer East's hand tiles are in ascending sort order