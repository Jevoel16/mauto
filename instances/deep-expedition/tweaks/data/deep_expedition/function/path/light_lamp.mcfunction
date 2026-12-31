# The light is an invisible block, and only goes where there is air.
setblock ~ ~1 ~ minecraft:light[level=14] keep

# The lamp stands on a free block beside the player, or right here when there is none.
execute align xyz positioned ~1 ~ ~ if function deep_expedition:path/lamp_fits run return run function deep_expedition:path/place_lamp
execute align xyz positioned ~-1 ~ ~ if function deep_expedition:path/lamp_fits run return run function deep_expedition:path/place_lamp
execute align xyz positioned ~ ~ ~1 if function deep_expedition:path/lamp_fits run return run function deep_expedition:path/place_lamp
execute align xyz positioned ~ ~ ~-1 if function deep_expedition:path/lamp_fits run return run function deep_expedition:path/place_lamp
execute align xyz run function deep_expedition:path/place_lamp
