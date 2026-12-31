# One step of the path for one player. Dead players wait for the respawn.
execute store result score #health de.n run data get entity @s Health 10
execute if score #health de.n matches ..0 run return 0

execute unless score @s de.stage matches 1.. run function deep_expedition:path/begin
# Worlds from 3.0.0 have no value here, which made every stop look reached.
execute unless score @s de.inside matches 0.. run scoreboard players set @s de.inside 0
execute unless score @s de.run matches 0.. run scoreboard players operation @s de.run = #run de.n
execute unless score @s de.run = #run de.n run return run function deep_expedition:difficulty/reset_player
execute if score @s de.deaths matches 1.. run function deep_expedition:path/after_death
execute if score @s de.save matches 1 if predicate deep_expedition:on_ground run function deep_expedition:path/save
execute if score @s de.rebirth matches 1.. run function deep_expedition:rebirth/boost
execute if score @s de.status matches 4 run return run function deep_expedition:rebirth/offer

function deep_expedition:path/load
scoreboard players set #won de.n 0
execute if data storage deep_expedition:path now.boss store result score #won de.n run function deep_expedition:path/boss_won with storage deep_expedition:path now
execute if score #won de.n matches 1 run return run function deep_expedition:path/clear

execute store result score @s de.here run function deep_expedition:path/right_place with storage deep_expedition:path now
execute if score @s de.here matches 0 run return run title @s actionbar {"storage":"deep_expedition:path","nbt":"now.hint","color":"gold"}

execute if score @s de.status matches 0 run return run function deep_expedition:path/seek
function deep_expedition:path/look with storage deep_expedition:path now
execute if score @s de.status matches 2..3 if score @s de.inside matches 0 run function deep_expedition:path/check_lost
execute if score @s de.status matches 1 run return run function deep_expedition:path/travel
execute if score @s de.status matches 2 run return run function deep_expedition:path/arrived
execute if score @s de.status matches 3 run function deep_expedition:path/raid
