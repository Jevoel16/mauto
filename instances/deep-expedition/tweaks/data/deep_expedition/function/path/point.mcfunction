# Which of 8 ways to turn, from where the player looks to where the stop is.
$execute facing $(x) ~ $(z) summon minecraft:marker run function deep_expedition:path/measure_turn
execute store result score #look de.n run data get entity @s Rotation[0]
scoreboard players operation #turn de.n -= #look de.n
scoreboard players add #turn de.n 742
scoreboard players set #circle de.n 360
scoreboard players set #slice de.n 45
scoreboard players operation #turn de.n %= #circle de.n
scoreboard players operation #turn de.n /= #slice de.n
execute store result storage deep_expedition:path player.turn int 1 run scoreboard players get #turn de.n
$execute facing $(x) ~ $(z) positioned ~ ~0.8 ~ run function deep_expedition:path/draw

# A pillar of light at the stop itself, seen through the distance.
$execute positioned $(x) ~20 $(z) run particle minecraft:end_rod ~ ~ ~ 0.3 25 0.3 0 25 force @s
