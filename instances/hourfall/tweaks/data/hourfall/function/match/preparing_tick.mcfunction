execute as @a[scores={hf.pick=1..}] run function hourfall:player/pick
execute as @a[scores={hf.player=2}] run function hourfall:player/playing
execute if entity @a run scoreboard players remove #time hf.num 1
scoreboard players operation #part hf.num = #time hf.num
scoreboard players set #20 hf.num 20
scoreboard players operation #part hf.num %= #20 hf.num
execute if score #part hf.num matches 0 run function hourfall:match/clock
execute if score #time hf.num matches 12000 run function hourfall:match/warn {left:"10 minutes"}
execute if score #time hf.num matches 6000 run function hourfall:match/warn {left:"5 minutes"}
execute if score #time hf.num matches 1200 run function hourfall:match/warn {left:"1 minute"}
execute if score #time hf.num matches ..0 run function hourfall:match/fighting
