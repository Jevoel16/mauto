# The first player's position is where everyone starts the hour
execute unless data storage hourfall:match home run function hourfall:player/save_home
execute if score #match hf.phase matches 3 run return run function hourfall:player/out
function hourfall:player/choosing
