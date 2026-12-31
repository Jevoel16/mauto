# The question is open for 60 seconds.
execute if entity @a[scores={new_difficulty=1}] run return run function deep_expedition:difficulty/change
scoreboard players remove #window de.n 1
execute if score #window de.n matches 0 run scoreboard players reset * new_difficulty
