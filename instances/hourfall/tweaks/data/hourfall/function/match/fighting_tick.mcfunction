# Deaths first, so nobody is pulled back in after dying
execute as @a[scores={hf.player=3,hf.deaths=1..}] run function hourfall:player/out
execute as @a[scores={hf.player=1..2}] run function hourfall:player/out
execute as @e[type=player,scores={hf.player=4},gamemode=!spectator] run function hourfall:player/watch
execute as @e[type=player,scores={hf.player=3}] at @s unless dimension hourfall:arena run function hourfall:player/enter_arena

# The marker shows that the arena is loaded, so a missing boss is a dead boss
execute if entity @e[type=minecraft:marker,tag=hf.arena] unless entity @e[tag=hf.boss] run scoreboard players add #gone hf.num 1
execute if entity @e[tag=hf.boss] run scoreboard players set #gone hf.num 0
execute if score #gone hf.num matches 40.. run return run function hourfall:match/won
execute if score #gone hf.num matches 0 if entity @a unless entity @a[scores={hf.player=3}] run function hourfall:match/lost
