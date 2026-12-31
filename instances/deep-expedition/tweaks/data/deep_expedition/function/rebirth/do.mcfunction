scoreboard players set @s rebirth 0
scoreboard players reset @s rebirth
scoreboard players add @s de.rebirth 1

function deep_expedition:rebirth/reset
tellraw @s [{"text":"Rebirth ","color":"gold","bold":true},{"score":{"name":"@s","objective":"de.rebirth"},"color":"gold","bold":true},{"text":". You start again, stronger.","color":"yellow","bold":false}]
