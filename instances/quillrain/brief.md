# Quillrain

**The game in one line:** you are a witch's apprentice in a valley where it never stops raining. Learn to draw magic and fill the seven blank pages of the Almanac.

## Identity

Quillrain's Almanac held every spell, recipe and flight path the valley knew, drawn in ink. A year of rain washed it blank. The apprentice has to learn each craft to draw its page again.

The idea came from stories about apprentice witches who draw their magic. The world, names, story and icon are original. Nothing is taken from a manga, film or another game.

A mod belongs in the pack when it helps the player do one of these:

1. Draw a spell.
2. Practise a witch's craft: herbs, rituals or flying.
3. Make a dry, warm place to work in.

**First ten minutes:** you start with the Almanac (the quest book), a magic book, a mirror, scrolls, and the glass and amethyst for four knots. Make a knot, then draw a spell that breaks a block.

**Main loop:** learn a craft, finish its page, and use the day of sun it brings to gather and build for the next one.

**Goal:** finish six pages in any order, then fly a broom above height 200 to end the rain.

## The pages

| Page          | Done when the player       | Supplies given                     |
| ------------- | -------------------------- | ---------------------------------- |
| Moon page     | Makes a knot               | Scrolls                            |
| Ink page      | Casts a spell with mana    | Witch hat, wand, Verdant Grimoire  |
| Wand page     | Writes a spell on an item  | Amethyst and glass                 |
| Leaf page     | Drinks a brew              | Hay and iron for the broom         |
| Wind page     | Rides a broom              | Salt and amethyst for a ritual     |
| Root page     | Gets an elemental node     | Scrolls and glow ink               |
| The last page | Flies a broom at 200 or up | The rain ends, for the whole world |

## The rain

It always rains until a page is finished. Each page brings 24,000 ticks (one day) of sun for everyone. Undead monsters don't burn in the rain, so sun is a real reward. After the last page, normal weather comes back. The states are in [state-machines.md](../../docs/state-machines.md).

## What's in it

| Part              | From Modrinth, or a tweak                               | Why                                                |
| ----------------- | ------------------------------------------------------- | -------------------------------------------------- |
| Drawn magic       | Trickster                                               | The player draws each spell as circles             |
| Herbs and rituals | Hexalia                                                 | Brewing, salt, rituals and herbs                   |
| Flying            | Magic Brooms                                            | Brooms are built by hand on a bench                |
| Workshop          | Another Furniture                                       | Chairs, shelves and tables that look vanilla       |
| Land              | Terralith                                               | New biomes made of vanilla blocks                  |
| Places            | ChoiceTheorem's Overhauled Village, Better Witch Huts   | Villages that fit the land, and huts worth a visit |
| The Almanac       | Odyssey Quests, with 8 quests written for the pack      | Says what to do next                               |
| Books and recipes | Patchouli, EMI                                          | Opens the Grimoire; look up any recipe             |
| Light             | LambDynamicLights                                       | A torch in the hand lights the rain                |
| Rain and pages    | Tweak: functions and advancements                       | The goal and the reward                            |
| Speed             | Sodium, Lithium, FerriteCore, ModernFix, Entity Culling | Runs better on 8 GB of memory                      |

`owo-lib` is pinned to 0.13.0-alpha.15.1, because Trickster needs 0.13 and the newest release is 0.12. Don't add ImmediatelyFast or Essential: Trickster says they clash with it.

## Looked for and not found

- A modpack with this theme. None on Modrinth on 2027-01-01.
- Another mod with drawn spells for Fabric 1.21.1. [Witch Atelier](https://modrinth.com/mod/witch-atelier) is NeoForge only and an early alpha. [WHA-Magic](https://modrinth.com/mod/wha-magic) is Fabric, but for Minecraft 26.2.
- A rain that lasts until a goal is met. Made with functions.

## Leave out for now

- AmbientSounds: an 85 MB download, and the pack should stay light
- MGN's Witch Hat: Trickster already has a hat, and it holds scrolls
- Shaders, because of memory
- NPC teachers and a prebuilt workshop
