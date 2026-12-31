advancement revoke @s only deep_expedition:path/kill
execute if score @s de.rebirth matches 1.. run function deep_expedition:rebirth/extra_xp
execute unless score @s de.status matches 3 run return 0
# Fights drift outside the walls, so the last 48 blocks around the stop count too.
function deep_expedition:path/measure_distance
execute unless score @s de.inside matches 1.. unless score #distance de.n matches ..48 run return 0
scoreboard players add @s de.kills 1

# A new checkpoint every 5 monsters.
scoreboard players operation #left de.n = @s de.kills
scoreboard players set #five de.n 5
scoreboard players operation #left de.n %= #five de.n
execute if score #left de.n matches 0 run scoreboard players set @s de.save 1
