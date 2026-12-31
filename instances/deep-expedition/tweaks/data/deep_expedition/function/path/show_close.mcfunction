execute if score @s de.level matches -1 run return run title @s actionbar [{"storage":"deep_expedition:path","nbt":"now.name","color":"yellow"},{"text":" is below you","color":"white"}]
execute if score @s de.level matches 1 run return run title @s actionbar [{"storage":"deep_expedition:path","nbt":"now.name","color":"yellow"},{"text":" is above you","color":"white"}]
title @s actionbar [{"storage":"deep_expedition:path","nbt":"now.name","color":"yellow"},{"text":" is right here. Look around, above and below","color":"white"}]
