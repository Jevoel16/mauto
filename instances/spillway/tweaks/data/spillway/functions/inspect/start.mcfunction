# Twice a second, everyone wearing goggles inspects the wheel they look at.
execute as @a[nbt={Inventory:[{Slot:103b,id:"create:goggles"}]}] at @s anchored eyes positioned ^ ^ ^ run function spillway:inspect/look
schedule function spillway:inspect/start 10t replace
