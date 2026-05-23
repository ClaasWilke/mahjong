Feature: Shanten-based NPC discard strategy

  # Story 118: NPCs measure hand progress using the shanten number
  # (how many tiles away from tenpai) rather than a per-tile connection count.

  Scenario: A complete winning hand has shanten -1
    Given a tile hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, bamboo-7, East Wind, East Wind" with 0 declared melds
    Then the shanten number is -1

  Scenario: A tenpai hand has shanten 0
    Given a tile hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind" with 0 declared melds
    Then the shanten number is 0

  Scenario: A hand one tile from tenpai has shanten 1
    Given a tile hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, bamboo-5, bamboo-6, East Wind, East Wind, South Wind" with 0 declared melds
    Then the shanten number is 1

  Scenario: NPC discards the tile that minimises shanten over equally-connected alternatives
    # characters-5 connects to characters-7 (distance 2), bamboo-6 connects to bamboo-5,
    # and East Wind connects to its pair — all three have connection count 1.
    # Only discarding characters-5 reaches tenpai (shanten 0); the others give shanten 1.
    Given an NPC hand of "bamboo-1, bamboo-2, bamboo-3, circles-4, circles-5, circles-6, characters-7, characters-8, characters-9, bamboo-5, bamboo-6, East Wind, East Wind, characters-5"
    When the NPC picks a tile to discard
    Then the discarded tile is "characters-5"