$execute if score @s hf.class matches 1 run loot give @s loot hourfall:relic/warrior_$(tier)
$execute if score @s hf.class matches 2 run loot give @s loot hourfall:relic/rogue_$(tier)
$execute if score @s hf.class matches 3 run loot give @s loot hourfall:relic/archer_$(tier)
$execute if score @s hf.class matches 4 run loot give @s loot hourfall:relic/wizard_$(tier)
$execute if score @s hf.class matches 5 run loot give @s loot hourfall:relic/paladin_$(tier)
$execute if score @s hf.class matches 6 run loot give @s loot hourfall:relic/priest_$(tier)
title @s actionbar {"text":"You found a relic","color":"gold"}
playsound minecraft:entity.player.levelup master @s
