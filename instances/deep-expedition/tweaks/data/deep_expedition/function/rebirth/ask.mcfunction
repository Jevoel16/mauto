tellraw @s {"text":"\nRebirth","color":"gold","bold":true}
tellraw @s {"text":"You lose: your items, ender chest, backpack, levels, skill points and flame powers.","color":"red"}
tellraw @s {"text":"You gain, for good: 2 hearts, 10% more damage and more XP from every monster.","color":"green"}
tellraw @s {"text":"The path starts again with new dungeons. Items in other chests stay where they are.","color":"gray"}
tellraw @s {"text":"[Rebirth now]","color":"gold","bold":true,"clickEvent":{"action":"run_command","value":"/trigger rebirth set 2"}}
