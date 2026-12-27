execute unless score #match hf.phase matches 3 run return fail
scoreboard players set @s hf.player 4
tellraw @s "You're out of this fight. You can watch until it ends."
