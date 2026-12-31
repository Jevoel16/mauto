# The table of stops. Statuses and transitions are in docs/state-machines.md,"hint":"Go back to the Overworld"}
scoreboard objectives add de.stage dummy
scoreboard objectives add de.status dummy
scoreboard objectives add de.x dummy
scoreboard objectives add de.z dummy
scoreboard objectives add de.kills dummy
scoreboard objectives add de.quiet dummy
scoreboard objectives add de.inside dummy
scoreboard objectives add de.here dummy
scoreboard objectives add de.level dummy
scoreboard objectives add de.wait dummy
scoreboard objectives add de.save dummy
scoreboard objectives add de.home_x dummy
scoreboard objectives add de.home_y dummy
scoreboard objectives add de.home_z dummy
scoreboard objectives add de.n dummy
scoreboard objectives add de.run dummy
scoreboard objectives add de.rebirth dummy
scoreboard objectives add de.deaths deathCount
scoreboard objectives add rebirth trigger
scoreboard objectives add new_difficulty trigger
execute unless score #run de.n matches 0.. run scoreboard players set #run de.n 0
gamerule keepInventory true

data modify storage deep_expedition:path arrows set value {0:"↑",1:"↗",2:"→",3:"↘",4:"↓",5:"↙",6:"←",7:"↖"}
data modify storage deep_expedition:path stops.1 set value {"id":"raiders","name":"the Raider Camp","dimension":"minecraft:overworld","kills":5,"hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.2 set value {"id":"crypt","name":"the Crypt","dimension":"minecraft:overworld","kills":12,"hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.3 set value {"id":"void_blossom","name":"the Void Blossom","dimension":"minecraft:overworld","boss":"void_blossom","hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.4 set value {"id":"great_dungeon","name":"the Great Dungeon","dimension":"minecraft:overworld","kills":20,"hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.5 set value {"id":"nether_stronghold","name":"the Nether Stronghold","dimension":"minecraft:the_nether","kills":20,"hint":"Build a portal with your obsidian and go to the Nether"}
data modify storage deep_expedition:path stops.6 set value {"id":"gauntlet","name":"the Nether Gauntlet","dimension":"minecraft:the_nether","boss":"gauntlet","hint":"Go back to the Nether"}
data modify storage deep_expedition:path stops.7 set value {"id":"keep","name":"the Dark Keep","dimension":"minecraft:overworld","kills":25,"hint":"Go home through your portal"}
data modify storage deep_expedition:path stops.8 set value {"id":"night_lich","name":"the Night Lich","dimension":"minecraft:overworld","boss":"night_lich","hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.9 set value {"id":"stronghold","name":"the Stronghold","dimension":"minecraft:overworld","kills":20,"hint":"Go back to the Overworld"}
data modify storage deep_expedition:path stops.10 set value {"id":"dragon","name":"the Ender Dragon","dimension":"minecraft:the_end","boss":"dragon","hint":"Go through the End portal in the stronghold","spot":{"x":0,"z":0}}
data modify storage deep_expedition:path stops.11 set value {"id":"obsidilith","name":"the Obsidilith","dimension":"minecraft:the_end","boss":"obsidilith","hint":"Go back to the End","outer":true}

function deep_expedition:path/every_second
function deep_expedition:path/every_quarter
