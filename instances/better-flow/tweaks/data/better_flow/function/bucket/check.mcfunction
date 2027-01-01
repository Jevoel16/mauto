# A closed trench wins. Otherwise the water loses one of its 8 levels every 20 seconds.
execute if function better_flow:trench/look run return 0
scoreboard players add @s bf.age 1
execute if score @s bf.age matches 20.. run function better_flow:bucket/dry
