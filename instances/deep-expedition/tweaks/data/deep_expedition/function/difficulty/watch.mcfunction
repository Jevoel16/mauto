# The chosen difficulty only changes with a yes, because it resets the path.
execute store result score #now de.n run difficulty
execute unless score #chosen de.n matches 1..3 run function deep_expedition:difficulty/first
execute if score #window de.n matches 1.. run function deep_expedition:difficulty/wait
execute store result score #now de.n run difficulty
execute if score #now de.n = #chosen de.n run return 0

scoreboard players operation #wanted de.n = #now de.n
scoreboard players operation #set de.n = #chosen de.n
function deep_expedition:difficulty/set
execute if score #wanted de.n matches 0 run return run tellraw @a {"text":"Peaceful has no monsters, so the path can't be cleared. The difficulty stays as it was.","color":"red"}
function deep_expedition:difficulty/ask
