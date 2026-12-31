tag @s add deep_expedition.scaled
execute if score #chosen de.n matches 1 run attribute @s minecraft:generic.max_health modifier add deep_expedition:difficulty -0.25 add_multiplied_total
execute if score #chosen de.n matches 3 run attribute @s minecraft:generic.max_health modifier add deep_expedition:difficulty 0.25 add_multiplied_total
execute unless score #chosen de.n matches 2 store result entity @s Health float 1 run attribute @s minecraft:generic.max_health get
