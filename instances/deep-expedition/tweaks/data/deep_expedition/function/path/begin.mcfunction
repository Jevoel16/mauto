scoreboard players set @s de.stage 1
scoreboard players set @s de.status 0
scoreboard players set @s de.wait 0
scoreboard players set @s de.kills 0
scoreboard players set @s de.here 0
scoreboard players set @s de.inside 0
scoreboard players set @s de.save 0
scoreboard players operation @s de.run = #run de.n
execute unless score @s de.rebirth matches 0.. run scoreboard players set @s de.rebirth 0
execute store result score @s de.home_x run data get entity @s Pos[0]
execute store result score @s de.home_y run data get entity @s Pos[1]
execute store result score @s de.home_z run data get entity @s Pos[2]
