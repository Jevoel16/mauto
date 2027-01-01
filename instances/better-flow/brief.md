# Better Flow

**The pack in one line:** water that obeys physics, with limited buckets, flowing rivers, full waterfalls with running droplets, splashes and eight kinds of rain, in a light modpack.

There are no machines and no quests. It is normal survival in a world where the water is worth looking at.

**First ten minutes:** make a new world, find a river and follow it uphill to a waterfall. Stand at the foot of it, then take a boat back down.

## What's in it

| Part            | From Modrinth, or made here                                | Why                                                          |
| --------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Flowing rivers  | Dynamic Waters                                             | Currents, rapids, pools and waterfalls, with mist            |
| Splashes        | Effective                                                  | Splashes, droplets and ripples                               |
| Moving in water | Wakes                                                      | Trails behind swimmers and boats                             |
| Rain            | Particle Rain                                              | Better rain and weather                                      |
| Kinds of rain   | Made here: [Better Rain](../../mods/better-rain/README.md) | Drizzle, downpours, sun showers and more, each with a switch |
| Water texture   | Made here, in `overrides/resourcepacks/better-flow-water`  | Full streams with running drops, and calm still water        |
| Speed           | Sodium, Lithium, FerriteCore, ModernFix, Entity Culling    | Runs better on 8 GB of memory                                |

## The water rules

| Water                                       | What happens                                                     | Made by                        |
| ------------------------------------------- | ---------------------------------------------------------------- | ------------------------------ |
| One bucket                                  | Spreads out, and loses a level every 20 seconds until it is gone | Flowing Fluids, and `bucket/`  |
| A player's pool                             | Stays while full water is next to it                             | `bucket/dry`                   |
| Sea, rivers and swamps                      | Refill on their own                                              | Flowing Fluids, Dynamic Waters |
| Springs, lakes and other natural water      | A full block taken with a bucket comes back after a second       | `natural/`                     |
| Two buckets in a closed three-block trench  | Never runs out                                                   | `trench/`                      |
| The same trench with a side or floor opened | Can run out again                                                | `trench/keep`                  |

The functions are in `tweaks/data/better_flow/function/`. "Closed" means a solid block on all eight sides and under all three cells. Slabs, stairs, fences, doors, leaves and glass panes don't count, because water gets through them. The top can be open.

Water within 6 blocks of a poured bucket doesn't count as natural, so a player can't make an endless pool that way.

## The water texture

It is original, drawn by `texture/draw-water.mjs`. Nothing is copied from Minecraft or another pack. To change it, edit the script and run it again:

- `DROPS` sets where the drops are, how long they are and how fast they fall.
- `flowPixel` draws falling water, and `stillPixel` draws still water.
- The pixels are grey because each biome tints its own water.

`texture/preview.png` is an animated picture of both.

## Settings

| Setting                              | Value            | Why                                                                |
| ------------------------------------ | ---------------- | ------------------------------------------------------------------ |
| Effective: waterfall clouds          | Off              | They show as solid white lumps, and Dynamic Waters has softer mist |
| Effective: waterfall sounds          | 0                | Dynamic Waters already has them                                    |
| Flowing Fluids: hide flowing texture | Off              | It would hide the falling water texture                            |
| Dynamic Waters: long greeting        | Off              | It filled the chat in every new world                              |
| Flowing Fluids: river currents       | Off              | Dynamic Waters has its own                                         |
| Graphics                             | Fancy            | Effective says water breaks with Fabulous                          |
| Sodium                               | Pinned to 0.6.13 | See below                                                          |

Effective has Veil 1.0.0 inside it. Sodium 0.8 needs Veil 4.1.2 or newer, so the newest Sodium doesn't start with Effective. Don't raise Sodium until Effective updates Veil.

## Rain

Better Rain adds its kinds to Particle Rain. `overrides/config/particlerain/particles.json` turns the normal rain off in the biomes where another kind takes over, so drizzle doesn't fall on top of full rain. To switch a kind off: **Mods → Particle Rain → settings**.

## Looked for and not found

Searched on 2027-01-01:

- A modpack about waterfalls or flowing water. None on Modrinth.
- A mod with different kinds of rain. Squall adds puddles and storms, and the packs called Better Rain & Snow only restyle normal rain.
- A resource pack for falling water. The ones there make water clearer, darker or another colour.

## Leave out for now

- Shaders, because of memory
