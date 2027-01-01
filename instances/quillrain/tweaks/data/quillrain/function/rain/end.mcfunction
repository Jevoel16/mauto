execute if score #rain quillrain matches 3 run return 0
schedule clear quillrain:rain/return
scoreboard players set #rain quillrain 3
weather clear
gamerule doWeatherCycle true
title @a subtitle {"text":"The Almanac is whole again","color":"white"}
title @a title {"text":"The rain has ended","color":"yellow"}
execute as @a at @s run playsound minecraft:ui.toast.challenge_complete master @s
