execute if score @s de.wait matches 1.. run return run scoreboard players remove @s de.wait 1
scoreboard players set #found de.n 0

# A fixed place, or the place a friend at the same stop already has, or a new one.
execute if data storage deep_expedition:path now.spot run function deep_expedition:path/use_spot
scoreboard players operation #stage de.n = @s de.stage
execute if score #found de.n matches 0 as @a[scores={de.status=1..3}] if score @s de.stage = #stage de.n run function deep_expedition:path/share
execute if score #found de.n matches 0 summon minecraft:item_display run function deep_expedition:path/find with storage deep_expedition:path now

execute if score #found de.n matches 0 run scoreboard players set @s de.wait 30
execute if score #found de.n matches 0 run return run tellraw @s [{"text":"Nothing found near here for ","color":"gray"},{"storage":"deep_expedition:path","nbt":"now.name"},{"text":". Travel a few hundred blocks. The path looks again every 30 seconds."}]
scoreboard players operation @s de.x = #x de.n
scoreboard players operation @s de.z = #z de.n
scoreboard players set @s de.status 1
tellraw @s [{"text":"Next stop: ","color":"yellow"},{"storage":"deep_expedition:path","nbt":"now.name","color":"gold","bold":true},{"text":" at x "},{"score":{"name":"@s","objective":"de.x"},"color":"gold"},{"text":", z "},{"score":{"name":"@s","objective":"de.z"},"color":"gold"},{"text":". Follow the flame arrow to the pillar of light."}]
title @s times 10 60 10
title @s subtitle {"text":"Follow the flame arrow","color":"yellow"}
title @s title {"storage":"deep_expedition:path","nbt":"now.name","color":"gold"}
playsound minecraft:block.note_block.bell master @s
