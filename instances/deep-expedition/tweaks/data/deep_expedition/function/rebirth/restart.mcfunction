scoreboard players set @s de.stage 1
scoreboard players set @s de.status 0
scoreboard players set @s de.wait 5
scoreboard players set @s de.kills 0
scoreboard players set @s de.inside 0
scoreboard players set @s de.save 0
function deep_expedition:start/kit
function deep_expedition:rebirth/boost
effect give @s minecraft:instant_health 1 10 true
effect give @s minecraft:resistance 10 4 true
tellraw @s [{"text":"Rebirth ","color":"gold","bold":true},{"score":{"name":"@s","objective":"de.rebirth"},"color":"gold","bold":true},{"text":". You start again, stronger. Press ","color":"yellow","bold":false},{"keybind":"key.heracles.open_quests","color":"gold","bold":false},{"text":" to choose a calling.","color":"yellow","bold":false}]
playsound minecraft:item.totem.use master @s
