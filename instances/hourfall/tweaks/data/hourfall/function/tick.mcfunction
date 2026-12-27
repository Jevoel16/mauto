execute if score #match hf.phase matches 0 run return run function hourfall:match/building_tick
execute if score #match hf.phase matches 1..3 as @e[type=player] unless score @s hf.player matches 1..5 run function hourfall:player/join
execute if score #match hf.phase matches 1 run return run function hourfall:match/choosing_tick
execute if score #match hf.phase matches 2 run return run function hourfall:match/preparing_tick
execute if score #match hf.phase matches 3 run return run function hourfall:match/fighting_tick
execute if score #match hf.phase matches 4..5 run return run function hourfall:match/ended_tick
execute if score #match hf.phase matches 6 as @e[type=player] unless score @s hf.player matches 5 run function hourfall:player/home
