execute unless score #match hf.phase matches 4..5 run return fail
scoreboard players set #match hf.phase 6
gamerule doImmediateRespawn false
gamerule mobGriefing true
execute in hourfall:arena run forceload remove all
tellraw @a "The match is over. You can keep exploring here, or make a new world to play again."
