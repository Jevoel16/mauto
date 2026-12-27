advancement revoke @s only hourfall:small_dungeon_chest
execute unless score @s hf.player matches 3 run return fail
execute store result score #roll hf.num run random value 1..100
# 30% chance: 22% chipped, 8% whole
execute if score #roll hf.num matches 1..22 run function hourfall:relic/give {tier:1}
execute if score #roll hf.num matches 23..30 run function hourfall:relic/give {tier:2}
