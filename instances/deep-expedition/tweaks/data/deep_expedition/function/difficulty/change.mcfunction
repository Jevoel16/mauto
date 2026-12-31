# A new run number resets each player, also those who join later.
scoreboard players set #window de.n 0
scoreboard players reset * new_difficulty
scoreboard players operation #chosen de.n = #wanted de.n
scoreboard players operation #set de.n = #wanted de.n
function deep_expedition:difficulty/set
scoreboard players add #run de.n 1
tellraw @a [{"text":"The difficulty is now ","color":"yellow"},{"storage":"deep_expedition:path","nbt":"difficulty","color":"gold","bold":true},{"text":"."}]
