# Wait while a side is not loaded, or it would look broken.
execute unless loaded ~3 ~ ~ run return 0
execute unless loaded ~-1 ~ ~ run return 0
execute unless loaded ~ ~ ~3 run return 0
execute unless loaded ~ ~ ~-1 run return 0
execute if entity @s[tag=better_flow.x] if function better_flow:trench/closed_x run return run function better_flow:trench/fill_x
execute if entity @s[tag=better_flow.z] if function better_flow:trench/closed_z run return run function better_flow:trench/fill_z
title @a[distance=..8] actionbar {"text":"The border is open. This water can run out now","color":"gold"}
kill @s
