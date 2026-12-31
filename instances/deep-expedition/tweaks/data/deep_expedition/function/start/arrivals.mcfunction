# Runs every second so a player who leaves too early is still handled later.
schedule function deep_expedition:start/arrivals 1s replace
execute as @a[tag=deep_expedition.arriving] at @s run function deep_expedition:start/check
