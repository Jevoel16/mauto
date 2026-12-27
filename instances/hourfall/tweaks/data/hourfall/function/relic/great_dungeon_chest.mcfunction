advancement revoke @s only hourfall:great_dungeon_chest
execute unless score @s hf.player matches 3 run return fail
execute store result score #roll hf.num run random value 1..100
# 45% chance: 16% chipped, 20% whole, 9% radiant
execute if score #roll hf.num matches 1..16 run function hourfall:relic/give {tier:1}
execute if score #roll hf.num matches 17..36 run function hourfall:relic/give {tier:2}
execute if score #roll hf.num matches 37..45 run function hourfall:relic/give {tier:3}
