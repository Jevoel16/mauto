# Deep Expedition Lite

**The game in one line:** [Deep Expedition](../deep-expedition/brief.md), for computers with little memory.

The path, checkpoints, difficulty rules, rebirth, quests and field guide come from the full pack through `"base": "deep-expedition"` in `instance.json`. Only files that must differ are here.

**Memory:** 2 GB for the game is enough, 3 GB gives it some room.

## Memory

I had Claude measure 3.2.1 on 2026-12-31, on a computer with 8 GB. A command flew the player over new land for 5 minutes, through the Nether for 3, and back to a raider camp for 1. The pack's settings were unchanged, in a small window. Every run was about 5 seconds behind right after the world opened, and none fell behind later.

| Limit   | Opening the world    | The 9 minutes          | Most memory the whole game took |
| ------- | -------------------- | ---------------------- | ------------------------------- |
| 4 GB    | Worked               | No lag                 | 3.5 GB                          |
| 3 GB    | Worked               | No lag                 | 3.3 GB                          |
| 2 GB    | Worked, 4 of 4 times | No lag                 | 2.9 GB                          |
| 1.75 GB | Worked, 2 of 2 times | Only half a minute run | 2.3 GB                          |
| 1.5 GB  | Ran out of memory    | Not reached            | 2.0 GB                          |

While playing, 0.7 to 0.9 GB stayed in use after a clean-up. Opening the world is the hard part: it fills any limit up to 3 GB for a moment. Boss fights, long sessions and playing with friends weren't measured.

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
