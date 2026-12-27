scoreboard players set #60 hf.num 60
scoreboard players operation #sec hf.num = #time hf.num
scoreboard players operation #sec hf.num /= #20 hf.num
execute store result bossbar hourfall:timer value run scoreboard players get #sec hf.num
scoreboard players operation #min hf.num = #sec hf.num
scoreboard players operation #min hf.num /= #60 hf.num
scoreboard players operation #sec hf.num %= #60 hf.num
execute if score #sec hf.num matches 10.. run bossbar set hourfall:timer name ["Boss fight in ",{"score":{"name":"#min","objective":"hf.num"}},":",{"score":{"name":"#sec","objective":"hf.num"}}]
execute if score #sec hf.num matches ..9 run bossbar set hourfall:timer name ["Boss fight in ",{"score":{"name":"#min","objective":"hf.num"}},":0",{"score":{"name":"#sec","objective":"hf.num"}}]
bossbar set hourfall:timer players @a
