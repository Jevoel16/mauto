function deep_expedition:path/measure_distance
execute if score @s de.inside matches 0 if score #distance de.n matches 41.. run return 0
scoreboard players set @s de.status 2
scoreboard players set @s de.save 1
