# Deep Expedition Lite

**The game in one line:** [Deep Expedition](../deep-expedition/brief.md), for computers with little memory.

The path, checkpoints, difficulty rules, rebirth, quests and field guide come from the full pack through `"base": "deep-expedition"` in `instance.json`. Only files that must differ are here.

**Goal:** playable with 2 to 3 GB for the game. Not measured yet.

## Left out

| Mod                                                      | What changes                                          |
| -------------------------------------------------------- | ----------------------------------------------------- |
| Terralith, Tectonic                                      | Minecraft's own terrain                               |
| RoadWeaver                                               | No roads. The arrow shows the way                     |
| Towns and Towers, Moog's structures, YUNG's Mineshafts   | Fewer places. Every stop still has at least one       |
| Simply Swords                                            | Extra chest loot is Minecraft's own swords and axes   |
| AmbientSounds, LambDynamicLights, Xaero's World Map, EMI | No wind sounds, light in the hand, big map or recipes |

View distance is 6 and graphics are on Fast. Both can be raised in the options.

## Keeping it in step

Give both packs the same version. When the full pack's `predicate/` or `loot_misc.json` changes, change the copies here too. A test fails if Lite uses something from a mod it left out.
