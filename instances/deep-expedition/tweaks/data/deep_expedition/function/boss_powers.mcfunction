# Runs every second because death can remove modifiers. Adding one twice does nothing.
schedule function deep_expedition:boss_powers 1s replace

execute as @a[advancements={deep_expedition:night_lich=true}] run attribute @s minecraft:generic.max_health modifier add deep_expedition:night_lich 4 add_value

execute as @a[advancements={deep_expedition:void_blossom=true}] run attribute @s minecraft:generic.max_health modifier add deep_expedition:void_blossom 4 add_value
execute as @a[advancements={deep_expedition:void_blossom=true}] run attribute @s minecraft:generic.safe_fall_distance modifier add deep_expedition:void_blossom 5 add_value

execute as @a[advancements={deep_expedition:gauntlet=true}] run attribute @s minecraft:generic.max_health modifier add deep_expedition:gauntlet 4 add_value
execute as @a[advancements={deep_expedition:gauntlet=true}] run attribute @s minecraft:generic.knockback_resistance modifier add deep_expedition:gauntlet 0.3 add_value

execute as @a[advancements={deep_expedition:obsidilith=true}] run attribute @s minecraft:generic.max_health modifier add deep_expedition:obsidilith 4 add_value
execute as @a[advancements={deep_expedition:obsidilith=true}] run attribute @s minecraft:generic.attack_damage modifier add deep_expedition:obsidilith 2 add_value
