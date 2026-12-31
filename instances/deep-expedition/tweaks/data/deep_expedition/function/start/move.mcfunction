# Picks a random dry spot nearby. The next check decides whether to keep it.
effect give @s minecraft:resistance 20 4 true
effect give @s minecraft:slow_falling 20 0 true
execute at @s run spreadplayers ~ ~ 0 200 false @s
execute at @s run setworldspawn ~ ~ ~
