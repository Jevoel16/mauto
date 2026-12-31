# Runs every second because death can remove modifiers. Adding one twice does nothing.
scoreboard players operation #boost de.n = @s de.rebirth
execute store result storage deep_expedition:path boost.hearts int 4 run scoreboard players get #boost de.n
execute store result storage deep_expedition:path boost.damage double 0.1 run scoreboard players get #boost de.n
function deep_expedition:rebirth/add_boost with storage deep_expedition:path boost
function deep_expedition:rebirth/add_class_boost with storage deep_expedition:path boost
