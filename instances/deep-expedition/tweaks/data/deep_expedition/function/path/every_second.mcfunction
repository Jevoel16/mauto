schedule function deep_expedition:path/every_second 1s replace
function deep_expedition:difficulty/watch
function deep_expedition:difficulty/scale_new

# In a Hardcore world a death makes the player a spectator. Checkpoints bring them back.
execute as @a[gamemode=spectator,scores={de.deaths=1..}] run gamemode survival @s
execute as @a[tag=!deep_expedition.arriving,gamemode=!spectator] at @s run function deep_expedition:path/second
