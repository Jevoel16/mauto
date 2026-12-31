# Land that isn't loaded looks empty, so wait for it.
execute unless loaded ~-48 ~ ~-48 run return 0
execute unless loaded ~-48 ~ ~48 run return 0
execute unless loaded ~48 ~ ~-48 run return 0
execute unless loaded ~48 ~ ~48 run return 0

# Move on while any dungeon is within 48 blocks.
execute positioned ~ ~ ~-48 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~-32 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~-16 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~ if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~16 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~32 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move
execute positioned ~ ~ ~48 if function deep_expedition:start/dungeon_in_row run return run function deep_expedition:start/move

tag @s remove deep_expedition.arriving
function deep_expedition:start/welcome
