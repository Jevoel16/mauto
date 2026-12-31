# Deep Expedition

**The game in one line:** you are the last lamplighter. Follow the old roads and win back the four flames that kept them lit.

## Identity

The Lamplighters kept four flames that lit every road. Four bosses took them, and the roads went dark. You choose a calling, travel from lamp to lamp and win each flame back.

A mod or a change belongs in the pack when it helps the player do one of these. Otherwise it stays out.

1. Follow a road.
2. Bring light into the dark.
3. Get strong enough to win back a flame.

**First ten minutes:** you start with a backpack on your back, a quest book, a field guide, a lantern, food and torches. Pick one of six callings, then follow the flame arrow to the first dungeon.

**Main loop:** follow the arrow, clear the stop, get items and a skill point, go to the next one.

**Goal:** clear all 11 stops, then rebirth: lose your items and levels, keep better base stats and start the path again.

## The path

Every player has one path. An arrow of flames on the ground points to the next stop, and the text above the hotbar shows the direction and distance.

| Stop | Place             | Cleared by  | Reward worth noting             |
| ---- | ----------------- | ----------- | ------------------------------- |
| 1    | Raider camp       | 5 monsters  | Iron, shield                    |
| 2    | Crypt             | 12 monsters | Axe and bucket for the boss     |
| 3    | Void Blossom      | The boss    | 6 diamonds                      |
| 4    | Great dungeon     | 20 monsters | Obsidian and flint for a portal |
| 5    | Nether stronghold | 20 monsters | Fire resistance                 |
| 6    | Nether Gauntlet   | The boss    | Netherite scrap                 |
| 7    | Dark keep         | 25 monsters | 4 soul stars for the Lich       |
| 8    | Night Lich        | The boss    | 16 eyes of ender                |
| 9    | Stronghold        | 20 monsters | Arrows, golden apples           |
| 10   | Ender Dragon      | The boss    | Pearls for the gateway          |
| 11   | Obsidilith        | The boss    | Beacon, netherite               |

- Each stop gives a class skill point. Bosses also give a weapon skill point.
- A dungeon also counts as cleared after 90 seconds inside with no monster within 32 blocks, so nobody gets stuck.
- Checkpoints: one near each stop, one inside, and one every 5 monsters. Items and levels are always kept.
- Rebirth: 2 hearts, 10% damage and 2 XP per monster each time, with no limit. Items in placed chests are not removed.

How it works is in [state-machines.md](../../docs/state-machines.md).

## What's in it

| Part              | From Modrinth, or a tweak                                                        | Why                                                    |
| ----------------- | -------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Quests            | Odyssey Quests, with 14 quests in one line, written for the pack                 | Tells the story and says what to do next               |
| Field guide       | Patchouli, with 15 entries written for the pack                                  | A book with menus in place of the signed book          |
| Roads             | RoadWeaver, set to join villages, taverns, towers and large dungeons             | The world feels connected, and roads have lamps        |
| Fast travel       | Waystones                                                                        | No long walk home                                      |
| Callings          | Wizards, Paladins & Priests, Rogues & Warriors, Archers                          | Magic and a play style from the first minute           |
| Skills            | Pufferfish's Skills, Skill Tree (RPG Series)                                     | Fighting makes the calling stronger                    |
| Combat            | Better Combat, Combat Roll, Simply Swords                                        | Swings, dodging and more weapons                       |
| Terrain           | Terralith, Tectonic                                                              | New biomes and large mountains, made to work together  |
| Dungeons          | When Dungeons Arise, Dungeons and Taverns, YUNG's Better Dungeons and Mineshafts | Small crypts up to huge keeps, and the End castle      |
| More places       | Towns and Towers, Moog's Voyager and Nether Structures                           | More to meet along a road                              |
| Bosses            | Bosses of Mass Destruction                                                       | Holds the four flames                                  |
| Boss distance     | Tweak: extra placements for three bosses                                         | See Distances                                          |
| Boss difficulty   | Override: bosses_of_mass_destruction.json5                                       | See Boss changes                                       |
| The path          | Tweak: functions that find each stop, point to it and hand out the reward        | One clear way forward                                  |
| Rebirth           | Tweak: functions and permanent attribute bonuses                                 | A reason to play again                                 |
| Flame powers      | Tweak: a function gives +2 hearts and a bonus per boss                           | Each flame makes the next fight easier                 |
| Shared wins       | Tweak: five functions                                                            | Everyone within 100 blocks gets the win                |
| Loot per player   | Lootr                                                                            | Friends don't race for chests                          |
| Shared loot       | Override: rpg_series/loot_misc.json                                              | See Loot                                               |
| Light             | LambDynamicLights                                                                | A lantern in your hand lights the way                  |
| Death             | Tweak: keepInventory and checkpoints                                             | You lose nothing and come back at the dungeon          |
| Backpack and maps | Traveler's Backpack, Xaero's Minimap and World Map, Explorer's Compass           | The compass is now a Nether reward                     |
| Keys              | KeyVision, options.txt                                                           | Search, a visual keyboard, and no clashes on U, B or Z |
| Tooltips          | Override: Simply Tooltips turned off                                             | Simply Swords now uses Minecraft's own tooltips        |
| Sound and recipes | AmbientSounds, EMI                                                               | Wind and caves; look up any recipe                     |
| Speed             | Sodium, Lithium, FerriteCore, ModernFix, Entity Culling                          | Runs better on 8 GB of memory                          |
| Leather           | Tweak: smelt rotten flesh                                                        | Useful drops from zombies                              |

## Distances

In version 1 the Lich Tower could only appear in vanilla snowy land, at most once in each 1,600-block square. Version 2 adds a ring of towers and a ring of Void Blossom caves around spawn. They can appear in any Overworld biome, sea included, so the ring is never empty. The game measures from the middle of the world (0, 0). In a test world the cave was 320 blocks away and the tower 735.

| Boss            | Version 1                             | Version 2                                       |
| --------------- | ------------------------------------- | ----------------------------------------------- |
| Void Blossom    | About one per 1,000-block square      | Up to 3 between about 300 and 600 blocks        |
| Night Lich      | One per 1,600-block square, snow only | Up to 3 between about 500 and 1,000 blocks      |
| Nether Gauntlet | About one per 500-block square        | Same                                            |
| Obsidilith      | About one per 1,000-block square      | Also one per 450-block square, in the outer End |

## Boss changes

The Night Lich was the first boss in version 1. It teleports away from melee players, and that can't be changed in its config. It is now third, after two flames, a calling and skill points. The first boss is the Void Blossom, which never moves.

| Boss            | Setting                    | Was       | Now       |
| --------------- | -------------------------- | --------- | --------- |
| Void Blossom    | Health, attack             | 350, 12   | 220, 9    |
| Nether Gauntlet | Attack                     | 16        | 14        |
| Night Lich      | Health, missile damage     | 300, 9    | 240, 6    |
| Night Lich      | Slow effect, comet blast   | 5 s, 4    | 3 s, 2.5  |
| Night Lich      | Undead kills per soul star | 50        | 20        |
| Obsidilith      | Nothing                    | Last boss | Last boss |

## Loot

The class mods already add their gear to most dungeon chests. Simply Swords does too, but at 0.1% to 0.7% a chest. These extras go into 268 chests and vaults of the five dungeon mods, through a settings file the class mods read. No other mod's files are copied or replaced.

| Chest                                          | Chance of an extra item  | What it can be                                        |
| ---------------------------------------------- | ------------------------ | ----------------------------------------------------- |
| Normal                                         | 20%                      | Enchanted iron weapon, warp scroll or lantern         |
| Treasure and vaults                            | 35%                      | Enchanted diamond weapon, warp scroll or soul star    |
| Moog's Voyager chests and Moog's Nether vaults | 35%, or 50% for the best | The same, plus class weapons and armor they never got |

Class gear in chests only works from the second time the game starts, because the class mods save their item lists on the first run.

## Playtest of version 1

Two testers followed the guide and died to the first boss. They gave it 6/10 and 4/10.

| Feedback                                    | In version 2                                                                      |
| ------------------------------------------- | --------------------------------------------------------------------------------- |
| No identity or direction                    | The lamplighter story and the three rules above                                   |
| Guidebook is a plain signed book            | Field guide with menus                                                            |
| Depends on the compass instead of quests    | 21 quests. The compass comes later                                                |
| Guide says to make a bed                    | A quest shows the sleeping bag                                                    |
| Try Gravestones                             | Replaces Universal Graves                                                         |
| Controlling and a visual keyboard           | KeyVision has both. With Controlling installed, its keyboard never shows          |
| Check every mod's settings                  | Partly: bosses, roads, graves, tooltips, backpack and keys. The rest are defaults |
| Bosses are thousands of blocks away         | See Distances                                                                     |
| Simply Swords tooltip looks out of place    | Turned off                                                                        |
| Tweaks mod has no description               | Mauto now writes one for every pack                                               |
| Dungeons and Taverns, End castle            | It was already in the pack, but nothing led there. Now a quest does               |
| Lootr, dynamic lights, magic, skills, roads | Added                                                                             |
| Loot Integrations                           | Not on Modrinth, so I made the part the pack needs. See Loot                      |
| More structures                             | Towns and Towers, Moog's Voyager Structures                                       |
| First boss is annoying                      | See Boss changes                                                                  |

## Playtest of version 2.1

I had Claude play it on 2026-12-28 in four new worlds, with commands to jump between places. No one has played it from start to finish yet.

| Found                                                | Fixed in 2.1.1                                                 |
| ---------------------------------------------------- | -------------------------------------------------------------- |
| Every quest was called "New Quest"                   | Titles are written the way Odyssey Quests reads them           |
| Bosses were 1,022 and 2,145 blocks away in one world | They can appear in any biome: 320 to 544 and 735 to 772 blocks |
| The quest map opened on an empty corner              | It opens on the quests                                         |
| Callings were all named "Receive Random Loot"        | Each has its own name                                          |
| The backpack had no Equip button                     | The extra back slot is turned off                              |
| Controlling hid the visual keyboard                  | Controlling is out                                             |
| Making a world took about 3 minutes                  | About 1 minute, by planning roads over a smaller area          |
| The victory text was wider than the screen           | Smaller text                                                   |

## Changes in 3.2.1

I had Claude play 3.2.0 and 3.2.1 on 2026-12-31, with commands to move around. The arrow, the pillar of light, the lamps, coming back after a death, the kill count, the reward and the step to stop 2 all worked. Stops 2 to 11 and rebirth haven't been played.

| Found                                                        | Fixed                                                                                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| The raider camp stood in the sea, 434 blocks from the player | Camps are only on land, about one in every 384 by 384 blocks, instead of in a ring around the middle of the world |

## Changes in 3.2.0

A lamp lights up at each checkpoint. It is a display with an invisible light block, so it never blocks the way or the respawn. Lamps stay lit, and a new one isn't placed within 4 blocks of another. Not played yet.

## Changes in 3.1.0

I played 3.0.0. These fixes haven't been played yet.

| Found or asked for                          | Now                                                                                            |
| ------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| The first stop looked reached from anywhere | A missing start value is set. The arrow shows, and comes back if you walk away                 |
| The first camp was 830 blocks away          | A camp near the middle of the world (changed in 3.2.1), with a pillar of light above each stop |
| Kills didn't count                          | Same cause. Kills within 48 blocks of the stop count too                                       |
| Hardcore worlds end at the first death      | A player with a checkpoint comes back in survival                                              |
| Difficulty                                  | Easy: 25% less monster and boss health. Hard: 25% more. Damage was already Minecraft's job     |
| Changing the difficulty                     | Asks first, then resets everyone. Peaceful is refused                                          |
| The map showed every animal                 | Only hostile mobs and players                                                                  |
| No icon in the launcher                     | `icon.png` in the pack. The Modrinth App uses it                                               |

**Lite:** [deep-expedition-lite](../deep-expedition-lite/brief.md) is the same game with 45 files instead of 64.

## Changes in 3.0.0

Played once, for the first ten minutes.

| Asked for                               | Now                                                              |
| --------------------------------------- | ---------------------------------------------------------------- |
| The backpack couldn't be equipped       | You start with it on. It uses the back slot in the inventory     |
| Checkpoints in dungeons and boss fights | See The path. Gravestones is out, because nothing drops any more |
| One straight path with arrows           | See The path. The 21 quests became 14 in one line                |
| Rebirth                                 | After stop 11                                                    |

## Changes in 2.1.2

I played 2.1.1 and started inside a dungeon. These fixes haven't been played yet.

| Found                                           | Fixed in 2.1.2                                                                                        |
| ----------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| The first spawn was inside a dungeon            | A new player is moved, with the world spawn, until no dangerous place is within 48 blocks             |
| The first message was Terralith's               | Terralith's message is off in its config. The pack greets the player by name and points to the quests |
| The start items announced backpack advancements | Chat announcements are off for the 3 seconds it takes to hand the items out                           |

**Not tested:** two players together. Odyssey Quests 2.0.3 has a bug that can disconnect players who join someone else's world. Its authors fixed it on 2026-11-23 but haven't released it.

## Looked for and not found

- Loot Integrations on Modrinth. The Loot section replaces it. A mod called VisualKeybinds is there, but it only labels hotbar slots and needs Minecraft 26.3.
- FTB Quests on Modrinth. Odyssey Quests is there and reads its quests from the pack's config folder.

## Leave out for now

- NPCs. Easy NPC could put a Lamplighter in the first village, but each one has to be placed by hand
- A second set of bosses
- Shaders, because of memory
