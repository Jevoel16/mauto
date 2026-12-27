scoreboard players set @s hf.player 5
clear @s minecraft:written_book[minecraft:custom_data~{hourfall_class_book:true}]
gamemode survival @s
execute if data storage hourfall:match home run function hourfall:player/go_home with storage hourfall:match home
