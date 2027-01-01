execute if block ~ ~ ~ minecraft:water[level=0] run return run execute align xyz positioned ~0.5 ~0.5 ~0.5 run summon minecraft:marker ~ ~ ~ {Tags:["better_flow.aim"]}
scoreboard players remove #steps bf.age 1
execute if score #steps bf.age matches 1.. positioned ^ ^ ^0.25 run function better_flow:natural/find
