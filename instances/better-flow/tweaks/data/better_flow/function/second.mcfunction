execute as @e[type=marker,tag=better_flow.refill] at @s run function better_flow:natural/refill
execute as @e[type=marker,tag=better_flow.spring] at @s run function better_flow:trench/keep
execute as @e[type=marker,tag=better_flow.bucket] at @s run function better_flow:bucket/second
schedule function better_flow:second 1s replace
