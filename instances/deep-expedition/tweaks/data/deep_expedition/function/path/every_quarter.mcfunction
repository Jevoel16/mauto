schedule function deep_expedition:path/every_quarter 5t replace
execute as @a[tag=!deep_expedition.arriving,scores={de.status=1..3,de.here=1}] at @s run function deep_expedition:path/arrow
