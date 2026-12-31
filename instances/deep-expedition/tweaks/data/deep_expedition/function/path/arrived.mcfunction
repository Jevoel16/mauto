execute if score @s de.inside matches 0 run return 0
scoreboard players set @s de.status 3
scoreboard players set @s de.kills 0
scoreboard players set @s de.quiet 0
scoreboard players set @s de.save 1
title @s times 10 40 10
title @s subtitle {"storage":"deep_expedition:path","nbt":"now.name","color":"gold"}
title @s title ""
