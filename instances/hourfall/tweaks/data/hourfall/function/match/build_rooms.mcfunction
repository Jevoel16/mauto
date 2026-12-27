# Starting room
fill -8 64 -8 8 71 8 minecraft:deepslate_tiles hollow
fill -8 67 -8 8 67 -8 minecraft:sea_lantern
fill -8 67 8 8 67 8 minecraft:sea_lantern
fill -8 67 -8 -8 67 8 minecraft:sea_lantern
fill 8 67 -8 8 67 8 minecraft:sea_lantern

# Arena: stone walls with a light band, then barriers. The boss jumps 24 blocks up, so the roof is high.
fill 497 65 497 543 72 497 minecraft:deepslate_bricks
fill 497 65 543 543 72 543 minecraft:deepslate_bricks
fill 497 65 497 497 72 543 minecraft:deepslate_bricks
fill 543 65 497 543 72 543 minecraft:deepslate_bricks
fill 497 68 497 543 68 497 minecraft:sea_lantern
fill 497 68 543 543 68 543 minecraft:sea_lantern
fill 497 68 497 497 68 543 minecraft:sea_lantern
fill 543 68 497 543 68 543 minecraft:sea_lantern
fill 497 73 497 543 104 497 minecraft:barrier
fill 497 73 543 543 104 543 minecraft:barrier
fill 497 73 497 497 104 543 minecraft:barrier
fill 543 73 497 543 104 543 minecraft:barrier
fill 497 105 497 543 105 543 minecraft:barrier
summon minecraft:marker 520.5 65 520.5 {Tags:["hf.arena"]}
