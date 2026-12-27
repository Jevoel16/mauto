# State machines

Both belong to Hourfall. The files are in `instances/hourfall/tweaks/data/hourfall/function/`.

## Match

Stored as `#match` in the `hf.phase` score. Each state has one function in `match/` that enters it. Except for the first, each checks the current state and does nothing if the change isn't allowed.

| State     | Number | Entered by  | Allowed from | When                                          |
| --------- | ------ | ----------- | ------------ | --------------------------------------------- |
| building  | 0      | `building`  | no state     | The world is new                              |
| choosing  | 1      | `choosing`  | building     | The room and arena are built                  |
| preparing | 2      | `preparing` | choosing     | Every player is ready                         |
| fighting  | 3      | `fighting`  | preparing    | The hour is up                                |
| won       | 4      | `won`       | fighting     | The boss has been gone for 2 seconds          |
| lost      | 5      | `lost`      | fighting     | No player is left in the fight                |
| over      | 6      | `over`      | won, lost    | 1 minute after a win, 10 seconds after a loss |

## Player

Stored in each player's `hf.player` score. The functions are in `player/`.

| State    | Number | Entered by | Allowed from          | When                                             |
| -------- | ------ | ---------- | --------------------- | ------------------------------------------------ |
| choosing | 1      | `choosing` | no state              | They join before the fight                       |
| ready    | 2      | `ready`    | choosing              | They have a class and click I am ready           |
| playing  | 3      | `playing`  | ready                 | The hour starts, or is already running           |
| out      | 4      | `out`      | any, during the fight | They die, or have no class when the fight starts |
| home     | 5      | `home`     | any                   | The match is over                                |
