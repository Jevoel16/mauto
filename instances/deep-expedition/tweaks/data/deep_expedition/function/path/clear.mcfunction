# Friends at the same stop within 100 blocks clear it too.
scoreboard players operation #stage de.n = @s de.stage
execute as @a[distance=..100,tag=!deep_expedition.arriving] if score @s de.stage = #stage de.n run function deep_expedition:path/clear_one
