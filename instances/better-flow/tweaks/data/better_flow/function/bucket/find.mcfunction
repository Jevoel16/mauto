execute if block ~ ~ ~ minecraft:water run return run execute align xyz positioned ~0.5 ~0.5 ~0.5 run function better_flow:bucket/mark
scoreboard players remove #steps bf.age 1
execute if score #steps bf.age matches 1.. positioned ^ ^ ^0.25 run function better_flow:bucket/find
