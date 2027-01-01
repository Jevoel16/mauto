execute as @a[scores={bf.pour=1..}] at @s anchored eyes positioned ^ ^ ^ run function better_flow:bucket/poured
execute as @a[scores={bf.fill=1..}] at @s as @e[type=marker,tag=better_flow.aim,distance=..8,sort=nearest,limit=1] at @s run function better_flow:natural/taken
scoreboard players set @a bf.pour 0
scoreboard players set @a bf.fill 0
# Remember which full water block each empty bucket points at, because it is gone once it is taken.
kill @e[type=marker,tag=better_flow.aim]
execute as @a if items entity @s weapon.* minecraft:bucket at @s anchored eyes positioned ^ ^ ^ run function better_flow:natural/aim
