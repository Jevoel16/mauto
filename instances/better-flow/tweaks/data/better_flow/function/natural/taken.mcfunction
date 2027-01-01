# Water near a poured bucket or a trench is not natural.
execute if entity @e[type=marker,tag=better_flow.bucket,distance=..6] run return 0
execute if entity @e[type=marker,tag=better_flow.spring,distance=..6] run return 0
execute unless entity @e[type=marker,tag=better_flow.refill,distance=..0.4] run summon minecraft:marker ~ ~ ~ {Tags:["better_flow.refill"]}
