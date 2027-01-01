# Better Rain

Eight kinds of rain for Minecraft 1.21.1 on Fabric. It needs [Particle Rain](https://modrinth.com/mod/particle-rain), which draws the weather, and it runs only on the player's side.

| Kind            | Where and when                               | What it looks like                |
| --------------- | -------------------------------------------- | --------------------------------- |
| Drizzle         | Forests and taigas, in normal rain           | Tiny, slow drops                  |
| Downpour        | Jungles and dark forests                     | Thick, fast rain                  |
| Sideways rain   | Windswept hills, beaches and cool oceans     | Rain blown by strong wind         |
| Misty rain      | Swamps                                       | Small drops that hang in the air  |
| Sun shower      | Plains, meadows and warm oceans, normal rain | A few bright, clear drops         |
| Petal rain      | Cherry groves                                | Pink petals falling with the rain |
| Storm sheets    | Everywhere, in thunderstorms                 | Wide sheets of driven rain        |
| Dripping leaves | Under leaves, while it rains                 | Drops falling from the trees      |

## Turn a kind off

Open **Mods → Particle Rain → settings** (this needs Mod Menu). Every kind starts with "Better", such as "Better drizzle", and has its own on/off button.

Used without Better Flow, the normal rain keeps falling along with these. Better Flow turns the normal rain off where another kind takes over.

## How it works

There is no Java code. Particle Rain reads `assets/particlerain/particles.json` from every mod and adds them together. The drops are drawn by `source/draw-rain.mjs`, and the kinds are set in `source/write-rain.mjs`. Build it with `node src/cli.ts mod better-rain`.
