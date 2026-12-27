execute unless score #match hf.phase matches 2 run return fail
scoreboard players set #match hf.phase 3
scoreboard players set #gone hf.num 0
scoreboard players reset * hf.deaths
bossbar set hourfall:timer visible false
gamerule doImmediateRespawn true
gamerule mobGriefing false
execute store result score #difficulty hf.num run difficulty
execute if score #difficulty hf.num matches 0 run difficulty easy
execute as @a[scores={hf.player=3}] run loot give @s loot hourfall:rune_breaker

# 200 health, plus 120 for each player after the first
execute store result score #health hf.num if entity @a[scores={hf.player=3}]
scoreboard players set #120 hf.num 120
scoreboard players operation #health hf.num *= #120 hf.num
scoreboard players add #health hf.num 80
execute store result storage hourfall:match boss.health int 1 run scoreboard players get #health hf.num
execute in hourfall:arena run function hourfall:match/summon_boss with storage hourfall:match boss

title @a title {"text":"The hour is up","color":"red"}
title @a subtitle "Defeat the Obsidilith"
