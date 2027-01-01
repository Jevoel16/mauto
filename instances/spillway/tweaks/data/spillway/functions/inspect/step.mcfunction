# Half a block at a time, up to 8 blocks.
execute if block ~ ~ ~ #spillway:wheels run function spillway:inspect/wheel
scoreboard players remove #steps spillway 1
execute if score #steps spillway matches 1.. positioned ^ ^ ^0.5 run function spillway:inspect/step
