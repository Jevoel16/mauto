execute if entity @a run scoreboard players remove #time hf.num 1
execute if score #time hf.num matches ..0 run function hourfall:match/over
