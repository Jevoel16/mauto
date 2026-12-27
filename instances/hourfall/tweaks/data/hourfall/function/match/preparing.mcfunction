execute unless score #match hf.phase matches 1 run return fail
scoreboard players set #match hf.phase 2
# One hour: 60 x 60 seconds x 20 ticks
scoreboard players set #time hf.num 72000
time set day
bossbar set hourfall:timer max 3600
bossbar set hourfall:timer color yellow
bossbar set hourfall:timer visible true
