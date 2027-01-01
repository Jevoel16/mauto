execute unless function better_flow:trench/closed_z run return fail
scoreboard players set #pours bf.pours 0
execute positioned ~-0.5 ~-0.5 ~-0.5 as @e[type=marker,tag=better_flow.bucket,dx=0,dy=0,dz=2] run scoreboard players operation #pours bf.pours += @s bf.pours
execute unless score #pours bf.pours matches 2.. run return fail
execute positioned ~-0.5 ~-0.5 ~-0.5 run kill @e[type=marker,tag=better_flow.bucket,dx=0,dy=0,dz=2]
summon minecraft:marker ~ ~ ~ {Tags:["better_flow.spring","better_flow.z"]}
playsound minecraft:block.pointed_dripstone.drip_water_into_cauldron block @a ~ ~ ~ 1 0.8
title @a[distance=..8] actionbar {"text":"This water will not run out while its border is closed","color":"aqua"}
return 1
