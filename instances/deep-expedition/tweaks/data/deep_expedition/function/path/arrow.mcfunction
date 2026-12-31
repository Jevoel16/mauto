function deep_expedition:path/load
execute if score @s de.status matches 3 run return run function deep_expedition:path/show_raid
function deep_expedition:path/measure_distance
execute if score #distance de.n matches ..16 run return run function deep_expedition:path/show_close
function deep_expedition:path/point with storage deep_expedition:path player
function deep_expedition:path/pick_arrow with storage deep_expedition:path player
title @s actionbar [{"storage":"deep_expedition:path","nbt":"arrow","color":"gold","bold":true},{"text":"  "},{"storage":"deep_expedition:path","nbt":"now.name","color":"yellow"},{"text":"  ","bold":false},{"score":{"name":"#distance","objective":"de.n"},"color":"white"},{"text":" blocks","color":"white"}]
