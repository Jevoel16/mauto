scoreboard players set @s bf.age 1
execute unless block ~ ~ ~ minecraft:water run return run kill @s
# Next to more full water this is a pool, and a pool stays.
execute if block ~1 ~ ~ minecraft:water[level=0] run return 0
execute if block ~-1 ~ ~ minecraft:water[level=0] run return 0
execute if block ~ ~ ~1 minecraft:water[level=0] run return 0
execute if block ~ ~ ~-1 minecraft:water[level=0] run return 0
execute if block ~ ~-1 ~ minecraft:water[level=0] run return 0
particle minecraft:cloud ~ ~0.5 ~ 0.2 0.1 0.2 0.01 3
execute if block ~ ~ ~ minecraft:water[level=7] run return run setblock ~ ~ ~ minecraft:air
execute if block ~ ~ ~ minecraft:water[level=6] run return run setblock ~ ~ ~ minecraft:water[level=7]
execute if block ~ ~ ~ minecraft:water[level=5] run return run setblock ~ ~ ~ minecraft:water[level=6]
execute if block ~ ~ ~ minecraft:water[level=4] run return run setblock ~ ~ ~ minecraft:water[level=5]
execute if block ~ ~ ~ minecraft:water[level=3] run return run setblock ~ ~ ~ minecraft:water[level=4]
execute if block ~ ~ ~ minecraft:water[level=2] run return run setblock ~ ~ ~ minecraft:water[level=3]
execute if block ~ ~ ~ minecraft:water[level=1] run return run setblock ~ ~ ~ minecraft:water[level=2]
execute if block ~ ~ ~ minecraft:water[level=0] run return run setblock ~ ~ ~ minecraft:water[level=1]
execute if block ~ ~ ~ minecraft:water[level=8] run return run setblock ~ ~ ~ minecraft:water[level=1]
