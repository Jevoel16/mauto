# Spillway

**The game in one line:** the great dam broke and the valley went dark. Build water wheels, dams and power lines to light it again.

## Identity

You are the engineer who stayed after the dam burst. Every mill, pump and lamp ran on its water, so every repair starts at the river.

The world, story, names and icon are original. The theme is hydropunk: water is the only source of power.

A mod belongs in the pack when it helps the player do one of these:

1. Move water.
2. Turn water into motion or electricity.
3. Spend that power on something useful.

**First ten minutes:** you start with the repair book, engineer's goggles, a wrench, andesite alloy, bread and torches. Find a river with lower ground near it, dig a channel and get one wheel turning.

**Main loop:** make more power, use it to build better parts, and run into the limit of your dam again.

**Goal:** a dam of nine turning wheels. After that the valley is yours to light.

## The repairs

They can be done in any order.

| Repair              | Done when the player                     | Spare parts                   |
| ------------------- | ---------------------------------------- | ----------------------------- |
| First Turn          | Looks at a turning wheel with goggles on | Andesite alloy, cogwheels     |
| The Mill            | Uses a millstone                         | Iron, shafts                  |
| The Workshop        | Uses a mechanical press                  | Pumps and pipes               |
| The Weir            | Inspects a dam of 4 turning wheels       | Copper, magnets               |
| The Spark           | Places a generator coil                  | Connectors and wire           |
| The First Lamp      | Places a street light                    | Magnetite, lamp posts         |
| Power at a Distance | Places a motor                           | Andesite alloy, iron          |
| The Great Dam       | Inspects a dam of 9 turning wheels       | Experience, and the win title |

A function reads the wheel the player looks at: `Speed` from Create, and `NueDamSize` from Create: No Unlimited Energy. A wheel that isn't turning never counts.

## What's in it

| Part        | From Modrinth, or a tweak                               | Why                                              |
| ----------- | ------------------------------------------------------- | ------------------------------------------------ |
| Machines    | Create                                                  | Wheels, gears, belts, pumps and presses          |
| Real water  | Flowing Fluids                                          | Water flows, falls and runs out                  |
| Dams        | Create: No Unlimited Energy                             | Power depends on flow, height and the dam's size |
| Electricity | Create: New Age                                         | Coils, magnets, wires, motors and street lights  |
| Repair book | Odyssey Quests, with 9 quests written for the pack      | Says what to do next                             |
| Recipes     | EMI                                                     | Look up any recipe                               |
| Inspection  | Tweak: functions and advancements                       | A repair counts only when the wheel really turns |
| Water only  | Tweak: 7 recipes turned off, and wind power set to zero | No windmills, steam, solar or reactors           |
| Speed       | Sodium, Lithium, FerriteCore, ModernFix, Entity Culling | Runs better on 8 GB of memory                    |

## Versions

- Minecraft 1.20.1, because Create for Fabric stops there.
- Flowing Fluids is pinned to 1.0.6. The dam mod was built for it, and 2.0 rewrote the water wheel code it changes. Don't update one without the other.
- On 1.20.1 the data folders are plural (`recipes`, `advancements`, `functions`), and quest titles are objects, not text with JSON inside.

## Looked for and not found

Searched on 2027-01-01, for any loader and version:

- A hydropunk or hydroelectric mod or modpack. None on Modrinth.
- Create for Fabric 1.21.1. Create Fly only has builds for other versions.

## Leave out for now

- A ruined dam and town to find in the world. They would have to be built by hand.
- Terralith and village mods, until the water has been tested on this PC
- Shaders, because of memory
