# Displays, not blocks: a real block here could stop the player from coming back to this spot.
summon minecraft:block_display ~ ~ ~ {Tags:["deep_expedition.lamp"],block_state:{Name:"minecraft:dark_oak_fence"}}
summon minecraft:block_display ~ ~1 ~ {Tags:["deep_expedition.lamp"],block_state:{Name:"minecraft:lantern"},brightness:{sky:15,block:15}}
particle minecraft:flame ~0.5 ~1.3 ~0.5 0.2 0.2 0.2 0.02 20
playsound minecraft:item.flintandsteel.use player @a ~ ~ ~
