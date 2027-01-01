# Water or air in the three cells, and solid blocks on every side and below.
execute unless block ~ ~ ~ #better_flow:open run return fail
execute unless block ~ ~ ~1 #better_flow:open run return fail
execute unless block ~ ~ ~2 #better_flow:open run return fail
execute if block ~ ~ ~-1 #better_flow:leaky run return fail
execute if block ~ ~ ~3 #better_flow:leaky run return fail
execute if block ~-1 ~ ~ #better_flow:leaky run return fail
execute if block ~1 ~ ~ #better_flow:leaky run return fail
execute if block ~-1 ~ ~1 #better_flow:leaky run return fail
execute if block ~1 ~ ~1 #better_flow:leaky run return fail
execute if block ~-1 ~ ~2 #better_flow:leaky run return fail
execute if block ~1 ~ ~2 #better_flow:leaky run return fail
execute if block ~ ~-1 ~ #better_flow:leaky run return fail
execute if block ~ ~-1 ~1 #better_flow:leaky run return fail
execute if block ~ ~-1 ~2 #better_flow:leaky run return fail
return 1
