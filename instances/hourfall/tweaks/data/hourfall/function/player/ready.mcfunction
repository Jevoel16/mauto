execute unless score @s hf.player matches 1 run return fail
scoreboard players set @s hf.player 2
tellraw @a [{"selector":"@s"}," is ready"]
