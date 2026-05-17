Feature: NPC discard strategy

  # Story 32: NPCs prefer discarding isolated tiles over breaking partial sets

  Scenario: An isolated tile is discarded over tiles in a partial sequence
    Given an NPC hand of "circles-1, bamboo-5, bamboo-6"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-1"

  Scenario: An isolated tile is discarded over tiles in a pair
    Given an NPC hand of "East Wind, circles-3, circles-3"
    When the NPC picks a tile to discard
    Then the discarded tile is "East Wind"

  Scenario: An isolated tile is discarded over tiles in a complete triplet
    Given an NPC hand of "bamboo-9, circles-4, circles-4, circles-4"
    When the NPC picks a tile to discard
    Then the discarded tile is "bamboo-9"

  Scenario: A tile two steps away in the same suit counts as a partial connection
    Given an NPC hand of "bamboo-3, bamboo-5, circles-9"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-9"

  # Story 101: prefer tiles of which three copies have already been discarded

  Scenario: A tile with three copies already discarded is preferred over an equally-isolated simple
    Given an NPC hand of "bamboo-1, bamboo-2, circles-5, East Wind"
    And these tiles have already been discarded: "East Wind, East Wind, East Wind"
    When the NPC picks a tile to discard
    Then the discarded tile is "East Wind"

  Scenario: A safe tile is not preferred when it is more connected than another isolated tile
    Given an NPC hand of "bamboo-3, bamboo-4, circles-7"
    And these tiles have already been discarded: "bamboo-3, bamboo-3, bamboo-3"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-7"

  Scenario: Fewer than three discarded copies do not trigger the safety preference
    Given an NPC hand of "circles-5, East Wind"
    And these tiles have already been discarded: "East Wind, East Wind"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-5"

  # Story 99: NPC discards: prefer simples over terminals/honours when equally isolated

  Scenario: A simple is preferred over an equally-isolated terminal for discard
    Given an NPC hand of "characters-3, characters-4, bamboo-1, circles-5"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-5"

  Scenario: A simple is preferred over an equally-isolated honour for discard
    Given an NPC hand of "bamboo-7, bamboo-8, Green Dragon, circles-4"
    When the NPC picks a tile to discard
    Then the discarded tile is "circles-4"