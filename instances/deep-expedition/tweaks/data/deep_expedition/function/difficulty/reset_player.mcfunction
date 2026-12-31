scoreboard players operation @s de.run = #run de.n
scoreboard players set @s de.rebirth 0
scoreboard players reset @s rebirth
function deep_expedition:rebirth/reset
tellraw @s {"text":"Your progress was reset. The path starts again.","color":"yellow"}
