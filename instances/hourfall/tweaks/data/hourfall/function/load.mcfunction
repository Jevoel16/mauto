scoreboard objectives add hf.phase dummy
scoreboard objectives add hf.player dummy
scoreboard objectives add hf.class dummy
scoreboard objectives add hf.num dummy
scoreboard objectives add hf.deaths deathCount
scoreboard objectives add hf.pick trigger
bossbar add hourfall:timer "Boss fight"
execute unless score #match hf.phase matches 0.. run function hourfall:match/building
