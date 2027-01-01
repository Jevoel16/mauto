# Runs once per player, the first time they join.
execute unless score #rain quillrain matches 1.. run function quillrain:rain/begin
loot give @s loot quillrain:start
tellraw @s ["",{"text":"\nWelcome to Quillrain, ","color":"aqua"},{"selector":"@s","color":"white","bold":true},{"text":".","color":"aqua"}]
tellraw @s ["",{"text":"The rain washed every page of the Almanac blank. You are the apprentice who will draw it again.","color":"gray"}]
tellraw @s ["",{"text":"Press ","color":"gray"},{"keybind":"key.heracles.open_quests","color":"aqua"},{"text":" to open the Almanac.\n","color":"gray"}]
