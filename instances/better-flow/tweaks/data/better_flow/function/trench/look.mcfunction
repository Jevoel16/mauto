# The bucket can be in any of the three cells, along x or z.
execute positioned ~ ~ ~ if function better_flow:trench/ready_x run return 1
execute positioned ~-1 ~ ~ if function better_flow:trench/ready_x run return 1
execute positioned ~-2 ~ ~ if function better_flow:trench/ready_x run return 1
execute positioned ~ ~ ~ if function better_flow:trench/ready_z run return 1
execute positioned ~ ~ ~-1 if function better_flow:trench/ready_z run return 1
execute positioned ~ ~ ~-2 if function better_flow:trench/ready_z run return 1
return fail
