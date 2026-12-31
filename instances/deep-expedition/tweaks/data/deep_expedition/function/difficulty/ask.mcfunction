execute if score #wanted de.n matches 1 run data modify storage deep_expedition:path difficulty set value "Easy"
execute if score #wanted de.n matches 2 run data modify storage deep_expedition:path difficulty set value "Normal"
execute if score #wanted de.n matches 3 run data modify storage deep_expedition:path difficulty set value "Hard"
scoreboard players set #window de.n 60
scoreboard players set @a new_difficulty 0
scoreboard players enable @a new_difficulty
tellraw @a [{"text":"\nChange the difficulty to ","color":"yellow"},{"storage":"deep_expedition:path","nbt":"difficulty","color":"gold","bold":true},{"text":"?"}]
tellraw @a {"text":"Warning: this resets everyone's progress. You lose your items, ender chest, backpack, levels, skill points, flame powers and rebirths, and the path starts again.","color":"red"}
tellraw @a {"text":"[Change it and reset]","color":"red","bold":true,"clickEvent":{"action":"run_command","value":"/trigger new_difficulty set 1"}}
tellraw @a {"text":"To keep your progress, do nothing. The difficulty stays as it was.","color":"gray"}
execute as @a at @s run playsound minecraft:block.note_block.bass master @s
