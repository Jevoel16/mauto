function deep_expedition:path/reward with storage deep_expedition:path now
puffish_skills points add @s skill_tree_rpgs:class_skills 1
execute if data storage deep_expedition:path now.boss run puffish_skills points add @s skill_tree_rpgs:weapon_skills 1
execute if data storage deep_expedition:path now{id:"stronghold"} if score @s de.rebirth matches 1.. run give @s minecraft:end_crystal 4

tellraw @s [{"text":"You cleared ","color":"yellow"},{"storage":"deep_expedition:path","nbt":"now.name","color":"gold","bold":true},{"text":". You got items and a skill point. Press "},{"keybind":"key.puffish_skills.open","color":"gold"},{"text":" to spend it."}]
playsound minecraft:ui.toast.challenge_complete master @s

scoreboard players add @s de.stage 1
scoreboard players set @s de.status 0
scoreboard players set @s de.wait 3
scoreboard players set @s de.kills 0
scoreboard players set @s de.inside 0
scoreboard players set @s de.here 0
execute if score @s de.stage matches 12.. run function deep_expedition:path/finish
