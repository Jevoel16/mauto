# Runs as a short-lived item display. The map it holds knows where the place is.
$loot replace entity @s contents loot deep_expedition:find/$(id)
execute if data entity @s item.components."minecraft:map_decorations"."+" run scoreboard players set #found de.n 1
execute store result score #x de.n run data get entity @s item.components."minecraft:map_decorations"."+".x
execute store result score #z de.n run data get entity @s item.components."minecraft:map_decorations"."+".z
kill @s
