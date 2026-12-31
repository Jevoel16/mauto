scoreboard players set @s rebirth 0
scoreboard players reset @s rebirth
scoreboard players add @s de.rebirth 1

clear @s
trinkets clear
item replace entity @s enderchest.0 with minecraft:air
item replace entity @s enderchest.1 with minecraft:air
item replace entity @s enderchest.2 with minecraft:air
item replace entity @s enderchest.3 with minecraft:air
item replace entity @s enderchest.4 with minecraft:air
item replace entity @s enderchest.5 with minecraft:air
item replace entity @s enderchest.6 with minecraft:air
item replace entity @s enderchest.7 with minecraft:air
item replace entity @s enderchest.8 with minecraft:air
item replace entity @s enderchest.9 with minecraft:air
item replace entity @s enderchest.10 with minecraft:air
item replace entity @s enderchest.11 with minecraft:air
item replace entity @s enderchest.12 with minecraft:air
item replace entity @s enderchest.13 with minecraft:air
item replace entity @s enderchest.14 with minecraft:air
item replace entity @s enderchest.15 with minecraft:air
item replace entity @s enderchest.16 with minecraft:air
item replace entity @s enderchest.17 with minecraft:air
item replace entity @s enderchest.18 with minecraft:air
item replace entity @s enderchest.19 with minecraft:air
item replace entity @s enderchest.20 with minecraft:air
item replace entity @s enderchest.21 with minecraft:air
item replace entity @s enderchest.22 with minecraft:air
item replace entity @s enderchest.23 with minecraft:air
item replace entity @s enderchest.24 with minecraft:air
item replace entity @s enderchest.25 with minecraft:air
item replace entity @s enderchest.26 with minecraft:air
xp set @s 0 points
xp set @s 0 levels
puffish_skills category erase @s skill_tree_rpgs:class_skills
puffish_skills category erase @s skill_tree_rpgs:weapon_skills

advancement revoke @s only deep_expedition:void_blossom
advancement revoke @s only deep_expedition:gauntlet
advancement revoke @s only deep_expedition:night_lich
advancement revoke @s only deep_expedition:obsidilith
advancement revoke @s only deep_expedition:dragon
advancement revoke @s only deep_expedition:path/raiders
advancement revoke @s only deep_expedition:path/crypt
advancement revoke @s only deep_expedition:path/void_blossom
advancement revoke @s only deep_expedition:path/great_dungeon
advancement revoke @s only deep_expedition:path/nether_stronghold
advancement revoke @s only deep_expedition:path/gauntlet
advancement revoke @s only deep_expedition:path/keep
advancement revoke @s only deep_expedition:path/night_lich
advancement revoke @s only deep_expedition:path/stronghold
advancement revoke @s only deep_expedition:path/dragon
advancement revoke @s only deep_expedition:path/obsidilith
attribute @s minecraft:generic.max_health modifier remove deep_expedition:void_blossom
attribute @s minecraft:generic.safe_fall_distance modifier remove deep_expedition:void_blossom
attribute @s minecraft:generic.max_health modifier remove deep_expedition:gauntlet
attribute @s minecraft:generic.knockback_resistance modifier remove deep_expedition:gauntlet
attribute @s minecraft:generic.max_health modifier remove deep_expedition:night_lich
attribute @s minecraft:generic.max_health modifier remove deep_expedition:obsidilith
attribute @s minecraft:generic.attack_damage modifier remove deep_expedition:obsidilith
attribute @s minecraft:generic.max_health modifier remove deep_expedition:rebirth
attribute @s minecraft:generic.attack_damage modifier remove deep_expedition:rebirth
function deep_expedition:rebirth/forget_class_boost
heracles resetall @s

execute store result storage deep_expedition:path home.x int 1 run scoreboard players get @s de.home_x
execute store result storage deep_expedition:path home.y int 1 run scoreboard players get @s de.home_y
execute store result storage deep_expedition:path home.z int 1 run scoreboard players get @s de.home_z
function deep_expedition:rebirth/go_home with storage deep_expedition:path home
function deep_expedition:rebirth/restart
