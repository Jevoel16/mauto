# Speed comes from Create. NueDamSize is how many turning wheels make up this dam.
scoreboard players set #steps spillway 0
execute store result score #speed spillway run data get block ~ ~ ~ Speed 10
execute store result score #dam spillway run data get block ~ ~ ~ NueDamSize
execute unless score #speed spillway matches 0 run advancement grant @s only spillway:repair/wheel
execute unless score #speed spillway matches 0 if score #dam spillway matches 4.. run advancement grant @s only spillway:repair/weir
execute unless score #speed spillway matches 0 if score #dam spillway matches 9.. run advancement grant @s only spillway:repair/dam
