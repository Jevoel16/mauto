# A finished page brings one day of sun.
execute if score #rain quillrain matches 3 run return 0
weather clear
scoreboard players set #rain quillrain 2
schedule function quillrain:rain/return 24000t replace
tellraw @a {"text":"The clouds open. You have a day of sun.","color":"yellow"}
