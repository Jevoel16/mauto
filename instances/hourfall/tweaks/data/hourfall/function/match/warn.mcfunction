$tellraw @a {"text":"$(left) until the boss fight","color":"gold"}
execute as @a at @s run playsound minecraft:block.bell.use master @s
bossbar set hourfall:timer color red
