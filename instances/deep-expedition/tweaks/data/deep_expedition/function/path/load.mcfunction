# Copies this player's stop from the table to "now".
execute store result storage deep_expedition:path player.stage int 1 run scoreboard players get @s de.stage
execute store result storage deep_expedition:path player.x int 1 run scoreboard players get @s de.x
execute store result storage deep_expedition:path player.z int 1 run scoreboard players get @s de.z
function deep_expedition:path/load_stop with storage deep_expedition:path player
