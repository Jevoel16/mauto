# Close to the real distance without square roots: the long side plus 3/8 of the short one.
execute store result score #dx de.n run data get entity @s Pos[0]
execute store result score #dz de.n run data get entity @s Pos[2]
scoreboard players operation #dx de.n -= @s de.x
scoreboard players operation #dz de.n -= @s de.z
scoreboard players set #minus de.n -1
execute if score #dx de.n matches ..-1 run scoreboard players operation #dx de.n *= #minus de.n
execute if score #dz de.n matches ..-1 run scoreboard players operation #dz de.n *= #minus de.n
execute if score #dx de.n < #dz de.n run scoreboard players operation #dx de.n >< #dz de.n
scoreboard players operation #distance de.n = #dx de.n
scoreboard players set #three de.n 3
scoreboard players set #eight de.n 8
scoreboard players operation #dz de.n *= #three de.n
scoreboard players operation #dz de.n /= #eight de.n
scoreboard players operation #distance de.n += #dz de.n
