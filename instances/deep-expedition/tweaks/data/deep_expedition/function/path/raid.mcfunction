# Bosses end with their own win. A dungeon ends after enough monsters, or 90 quiet seconds inside.
execute if data storage deep_expedition:path now.boss run return 0
execute store result score #need de.n run data get storage deep_expedition:path now.kills
execute if score @s de.kills >= #need de.n run return run function deep_expedition:path/clear

execute if entity @e[type=#deep_expedition:monsters,distance=..32,limit=1] run return run scoreboard players set @s de.quiet 0
execute if score @s de.inside matches 1.. run scoreboard players add @s de.quiet 1
execute if score @s de.quiet matches 90.. run function deep_expedition:path/clear
