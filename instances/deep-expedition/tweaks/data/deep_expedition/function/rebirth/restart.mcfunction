scoreboard players set @s de.stage 1
scoreboard players set @s de.status 0
scoreboard players set @s de.wait 5
scoreboard players set @s de.kills 0
scoreboard players set @s de.inside 0
scoreboard players set @s de.save 0
function deep_expedition:start/kit
execute if score @s de.rebirth matches 1.. run function deep_expedition:rebirth/boost
effect give @s minecraft:instant_health 1 10 true
effect give @s minecraft:resistance 10 4 true
tellraw @s [{"text":"Press ","color":"yellow"},{"keybind":"key.heracles.open_quests","color":"gold"},{"text":" to choose a calling."}]
playsound minecraft:item.totem.use master @s
