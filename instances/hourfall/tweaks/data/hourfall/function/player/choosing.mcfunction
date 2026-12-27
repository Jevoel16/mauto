scoreboard players set @s hf.player 1
scoreboard players set @s hf.class 0
scoreboard players enable @s hf.pick
gamemode adventure @s
execute in hourfall:arena run tp @s 0.5 65 0.5
loot give @s loot hourfall:class_book
title @s title "Choose your class"
title @s subtitle "Right-click the book"
tellraw @s "Right-click the book to choose a class, then click I am ready."
