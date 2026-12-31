loot give @s loot deep_expedition:start
scoreboard players set #worn de.n 0
execute store success score #worn de.n run trinkets set chest back 0 travelersbackpack:standard
execute if score #worn de.n matches 0 run give @s travelersbackpack:standard
