schedule function deep_expedition:path/every_second 1s replace
execute as @a[tag=!deep_expedition.arriving,gamemode=!spectator] at @s run function deep_expedition:path/second
