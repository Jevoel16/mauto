execute as @a[scores={hf.pick=1..}] run function hourfall:player/pick
execute if entity @a unless entity @a[scores={hf.player=1}] run function hourfall:match/preparing
