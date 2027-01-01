execute unless entity @e[type=marker,tag=better_flow.bucket,distance=..0.4] run summon minecraft:marker ~ ~ ~ {Tags:["better_flow.bucket"]}
scoreboard players add @e[type=marker,tag=better_flow.bucket,distance=..0.4] bf.pours 1
scoreboard players set @e[type=marker,tag=better_flow.bucket,distance=..0.4] bf.age 0
