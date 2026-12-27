scoreboard players operation #pick hf.num = @s hf.pick
scoreboard players set @s hf.pick 0
scoreboard players enable @s hf.pick
execute unless score @s hf.player matches 1 run return fail
execute if score #pick hf.num matches 7 if score @s hf.class matches 1..6 run return run function hourfall:player/ready
execute if score #pick hf.num matches 7 run return run tellraw @s {"text":"Choose a class first","color":"red"}
execute unless score #pick hf.num matches 1..6 run return fail
scoreboard players operation @s hf.class = #pick hf.num
execute if score @s hf.class matches 1 run title @s actionbar "Class: Warrior"
execute if score @s hf.class matches 2 run title @s actionbar "Class: Rogue"
execute if score @s hf.class matches 3 run title @s actionbar "Class: Archer"
execute if score @s hf.class matches 4 run title @s actionbar "Class: Wizard"
execute if score @s hf.class matches 5 run title @s actionbar "Class: Paladin"
execute if score @s hf.class matches 6 run title @s actionbar "Class: Priest"
