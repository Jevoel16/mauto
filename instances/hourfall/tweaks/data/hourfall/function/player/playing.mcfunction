execute unless score @s hf.player matches 2 run return fail
scoreboard players set @s hf.player 3
clear @s minecraft:written_book[minecraft:custom_data~{hourfall_class_book:true}]
gamemode survival @s
function hourfall:player/go_home with storage hourfall:match home
execute if score @s hf.class matches 1 run loot give @s loot hourfall:kit/warrior
execute if score @s hf.class matches 2 run loot give @s loot hourfall:kit/rogue
execute if score @s hf.class matches 3 run loot give @s loot hourfall:kit/archer
execute if score @s hf.class matches 4 run loot give @s loot hourfall:kit/wizard
execute if score @s hf.class matches 5 run loot give @s loot hourfall:kit/paladin
execute if score @s hf.class matches 6 run loot give @s loot hourfall:kit/priest
title @s title "Prepare"
title @s subtitle "Find relics in dungeon chests"
tellraw @s "Right-click your spell book to equip it, then hold your weapon to use its spells."
