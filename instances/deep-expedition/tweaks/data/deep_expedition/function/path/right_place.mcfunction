$execute unless dimension $(dimension) run return 0
# The last boss lives past the gateway, so the arrow waits until the player is there.
execute if data storage deep_expedition:path now.outer positioned 0 64 0 if entity @s[distance=..800] run return run function deep_expedition:path/gateway
return 1
