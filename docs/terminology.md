# Terminology

Use these terms consistently across code, UI text, feature files, commit messages, and action log entries.

| Term        | Meaning                                                                                                                                    |
| ----------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| **Game**    | One deal from tiles being dealt to a win or draw. The smallest unit of play.                                                               |
| **Round**   | One cycle of 4 games where each player deals exactly once, named by the prevailing wind: East Round, South Round, West Round, North Round. |
| **Session** | The complete sequence of all 4 rounds (16+ games). What the player plays from start to final score.                                        |

## Hierarchy

```
Session
└── Round (East / South / West / North)
    └── Game (one deal: deal → play → win or draw)
```

## UI text examples

- Win banner button: **"Next Game"**
- Wind indicator: **"East Round"**, **"South Round"**, …
- Final score screen heading: **"Session Over"**
- Action log: "You won this game", "Draw — wall exhausted"
