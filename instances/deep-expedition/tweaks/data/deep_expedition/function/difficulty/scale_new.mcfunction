# Minecraft already changes how hard monsters hit. This changes their health, once for each.
execute as @e[type=#deep_expedition:scaled,tag=!deep_expedition.scaled] run function deep_expedition:difficulty/scale
