# The difficulty picked when the world was made. Peaceful becomes Easy.
execute if score #now de.n matches 0 run tellraw @a {"text":"Peaceful has no monsters, so this world is now on Easy.","color":"red"}
execute if score #now de.n matches 0 run difficulty easy
execute if score #now de.n matches 0 run scoreboard players set #now de.n 1
scoreboard players operation #chosen de.n = #now de.n
