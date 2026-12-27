execute unless score #match hf.phase matches 3 run return fail
scoreboard players set #match hf.phase 4
scoreboard players set #time hf.num 1200
title @a title {"text":"Victory","color":"gold"}
title @a subtitle "The Obsidilith is defeated"
tellraw @a "You go home in 1 minute. The boss's chest is on top of the pillar."
execute as @a at @s run playsound minecraft:ui.toast.challenge_complete master @s
