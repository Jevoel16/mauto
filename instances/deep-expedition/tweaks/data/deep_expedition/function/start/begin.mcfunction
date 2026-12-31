# Runs once per player, the first time they join.
execute store result score #announce deep_expedition.start run gamerule announceAdvancements
execute if score #announce deep_expedition.start matches 1 run function deep_expedition:start/quiet

loot give @s loot deep_expedition:start
effect give @s minecraft:resistance 20 4 true
effect give @s minecraft:slow_falling 20 0 true
tag @s add deep_expedition.arriving
