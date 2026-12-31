scoreboard players set @s de.save 0
spawnpoint @s ~ ~ ~
execute unless entity @e[type=minecraft:block_display,tag=deep_expedition.lamp,distance=..4] run function deep_expedition:path/light_lamp
tellraw @s {"text":"Lamp lit. Checkpoint saved.","color":"green"}
playsound minecraft:block.respawn_anchor.charge master @s ~ ~ ~ 0.5
