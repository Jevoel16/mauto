# Is the player inside the stop, or is it above or below?
scoreboard players set @s de.level 0
execute if data storage deep_expedition:path now.spot run return run scoreboard players set @s de.inside 5
execute if score @s de.inside matches 1.. run scoreboard players remove @s de.inside 1
$execute if predicate deep_expedition:stop/$(id) run return run scoreboard players set @s de.inside 5
$execute store result score @s de.level run function deep_expedition:path/level {id:"$(id)"}
