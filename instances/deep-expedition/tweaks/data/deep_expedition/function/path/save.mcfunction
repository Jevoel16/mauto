scoreboard players set @s de.save 0
spawnpoint @s ~ ~ ~
tellraw @s {"text":"Checkpoint saved.","color":"green"}
playsound minecraft:block.respawn_anchor.charge master @s ~ ~ ~ 0.5
