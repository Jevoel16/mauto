# State machines

## The path in Deep Expedition

Each player has their own path. The status is the `de.status` score, and `de.stage` is the stop from 1 to 11. The functions are in `instances/deep-expedition/tweaks/data/deep_expedition/function/path/`. `second.mcfunction` runs once a second for each player and picks the next step.

| Status | Name     | What the player sees                        |
| ------ | -------- | ------------------------------------------- |
| 0      | seeking  | The name of the next stop, once it is found |
| 1      | travel   | A flame arrow, a direction and the distance |
| 2      | arrived  | The same, plus whether to go up or down     |
| 3      | raid     | Monsters defeated, or which boss to defeat  |
| 4      | finished | How to rebirth                              |

| From       | Event                                                 | To       | Function          |
| ---------- | ----------------------------------------------------- | -------- | ----------------- |
| none       | A player's first second in the world                  | seeking  | `path/begin`      |
| seeking    | A place is found, or a friend already has one         | travel   | `path/seek`       |
| travel     | Within 40 blocks, or inside. Saves a checkpoint       | arrived  | `path/travel`     |
| arrived    | Inside the place. Saves a checkpoint                  | raid     | `path/arrived`    |
| raid       | Enough monsters defeated, or 90 quiet seconds inside  | seeking  | `path/clear_one`  |
| any of 0-3 | The stop's boss is defeated                           | seeking  | `path/clear_one`  |
| any of 0-3 | A friend at the same stop within 100 blocks clears it | seeking  | `path/clear_one`  |
| seeking    | That was stop 11                                      | finished | `path/finish`     |
| finished   | `/trigger rebirth`, then a yes                        | seeking  | `rebirth/restart` |

A player who is outside the stop and 160 blocks or more from it goes from arrived or raid back to travel (`path/check_lost`), so the arrow returns.

Everything else is ignored. `/trigger rebirth` only works in finished: the game refuses it until `rebirth/offer` turns it on. In the wrong dimension the status stays the same and the player sees where to go.

To change a stop, edit its line in `path/setup.mcfunction`. Its places are in two files that must match: `tags/worldgen/structure/stop/` for the search and `predicate/stop/` for "is the player inside". A test compares them.

## Changing the difficulty

One for the whole world, in `function/difficulty/`. `#chosen` is the difficulty the world is on. `#window` counts down the seconds a question stays open.

| State   | Event                               | To      | What happens                                             |
| ------- | ----------------------------------- | ------- | -------------------------------------------------------- |
| settled | Someone picks another difficulty    | asking  | The old one is put back, and everyone sees the warning   |
| settled | Someone picks Peaceful              | settled | The old one is put back                                  |
| asking  | A player clicks Change it and reset | settled | The new one is set, and every player's progress is reset |
| asking  | 60 seconds pass                     | settled | Nothing changes                                          |

Players who are offline are reset when they join: `#run` goes up with each change, and a player whose `de.run` is different gets the reset.

## The rain in Quillrain

One for the whole world, in `instances/quillrain/tweaks/data/quillrain/function/rain/`. The status is the score `#rain` in the objective `quillrain`.

| Status | Name    | What the players see                              |
| ------ | ------- | ------------------------------------------------- |
| 1      | raining | Rain that doesn't stop, because weather is frozen |
| 2      | sun     | Clear weather for 24,000 ticks                    |
| 3      | ended   | Normal Minecraft weather                          |

| From    | Event                                      | To      | Function      |
| ------- | ------------------------------------------ | ------- | ------------- |
| none    | The first player joins                     | raining | `rain/begin`  |
| raining | A player finishes a page                   | sun     | `rain/pause`  |
| sun     | A player finishes a page; the day restarts | sun     | `rain/pause`  |
| sun     | 24,000 ticks pass                          | raining | `rain/return` |
| raining | A player finishes the last page            | ended   | `rain/end`    |
| sun     | The same. The timer is cleared             | ended   | `rain/end`    |

Ended is final: each function stops there, so a friend who finishes a page later doesn't bring the rain back.

## Poured water in Better Flow

One per place where a player poured a bucket, kept as a marker. The functions are in `instances/better-flow/tweaks/data/better_flow/function/`.

| State  | Marker tag           | What the player sees                         |
| ------ | -------------------- | -------------------------------------------- |
| drying | `better_flow.bucket` | The water gets lower every 20 seconds        |
| spring | `better_flow.spring` | Three full blocks that refill after a second |
| gone   | no marker            | No water from that bucket                    |

| From   | Event                                                  | To     | Function        |
| ------ | ------------------------------------------------------ | ------ | --------------- |
| none   | A player pours a bucket                                | drying | `bucket/mark`   |
| drying | Two pours are in one closed three-block trench         | spring | `trench/ready`  |
| drying | The water is gone                                      | gone   | `bucket/dry`    |
| spring | A side, the floor or one of the three cells is changed | drying | `trench/keep`   |
| drying | The water runs off to a block next to it               | drying | `bucket/follow` |

A broken spring leaves one drying marker in each of its cells, so closing the border again in time brings the spring back.
