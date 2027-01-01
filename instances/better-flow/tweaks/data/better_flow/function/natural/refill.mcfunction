execute if block ~ ~ ~ #better_flow:open run setblock ~ ~ ~ minecraft:water
# Flowing Fluids fills a bucket with a little water from each block around, so top those up too.
fill ~-3 ~ ~-3 ~3 ~ ~3 minecraft:water replace minecraft:water[level=1]
fill ~-3 ~ ~-3 ~3 ~ ~3 minecraft:water replace minecraft:water[level=2]
kill @s
