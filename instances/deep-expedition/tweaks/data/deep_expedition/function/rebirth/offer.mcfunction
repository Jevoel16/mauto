scoreboard players enable @s rebirth
execute if score @s rebirth matches 1 run function deep_expedition:rebirth/ask
execute if score @s rebirth matches 2 run return run function deep_expedition:rebirth/do
scoreboard players set @s rebirth 0
title @s actionbar {"text":"Type /trigger rebirth when you are ready to start again","color":"gold"}
