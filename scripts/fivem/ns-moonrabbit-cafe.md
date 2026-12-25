# Moon Rabbit Cafe (ns-moonrabbit-cafe)

Moon Rabbit, a walk-in cafe map with its own cafe job for FiveM (GTA V). It sits inside an existing building in Vespucci. No dependency. In it: a cafe business for one of your players, with staff, a coffee and cake job, a menu board editor and a cash box on the office computer, plus sitting and a rabbit to pet. The job needs a framework (ESX, QBCore, Qbox, ND, ox_core); all the rest runs without one.

## Location

Vespucci, Los Santos. Street entrance:

```lua
vector3(-1018.62, -1517.29, 5.61)
```

All rooms, doors, seats and work positions are listed below.

## Rooms

- Main hall with counter, cake display, tables and a round bench under the moon tree
- Rabbit room with low tables, rabbits and a small meadow
- Gallery upstairs with a sitting area and a moon seat for pictures
- Kitchen, storage with staff door, office
- Toilet with a working mirror
- Terrace at the pool

## Installation

1. Put `ns-moonrabbit-cafe` into your resources folder.
2. Add `ensure ns-moonrabbit-cafe` to your server config, after your framework.
3. Add the job (see "Job") and the two items (see "Items").
4. Restart the whole server.
5. Give the boss grade to the player who gets the cafe.

**Do not start or restart this resource while players are online.** Loading a new interior into a running game can crash the players near it.

**GTA V Legacy only.** The Enhanced client currently crashes with every new interior added by a resource. This is a Cfx issue. On the Cfx.re portal, pick the GTA V (Legacy) download, not the Enhanced one.

It replaces the building model `vb_44_center` and its far-away version in `vb_44_slod_children.ydd`, so it conflicts with other maps that change the same building.

## Menu boards

The three boards over the counter and the office monitor show a live menu. The boss stands at the office computer, presses E and edits names, notes, prices and the board colour, or starts from a ready menu. "Hang on the wall" saves it and changes the boards for every player. The menu survives a server restart.

Who can edit: the boss of the cafe job, and players with the ace in `Config.ManagerAce`:

```cfg
add_ace group.admin ns-moonrabbit-cafe.manager allow
```

A script can allow other players with `setManager`. Ready menus are in `Config.Templates`.

Server exports:

```lua
exports['ns-moonrabbit-cafe']:setManager(source, true)     -- let this player edit until they leave; false takes it back
exports['ns-moonrabbit-cafe']:getPrice('Moonmilk latte')   -- price of a line, nil when it is not on the menu
exports['ns-moonrabbit-cafe']:getMenu()                    -- { theme, boards = { { title, moons, rows = { { name, note, price } } } } }
exports['ns-moonrabbit-cafe']:setMenu(menu)                -- same shape, returns false when it is not valid
```

The server event `ns-moonrabbit-cafe:server:menuChanged` runs with the new menu after every change. Charge the price from `getPrice` on the server, never a price from the client.

## Job

The cafe is a normal framework job called `moonrabbit`. Add it once, then give grade 2 to the player who runs the cafe. That player hires the staff.

ESX:

```sql
INSERT INTO `jobs` (`name`, `label`) VALUES ('moonrabbit', 'Moon Rabbit Cafe');
INSERT INTO `job_grades` (`job_name`, `grade`, `name`, `label`, `salary`, `skin_male`, `skin_female`) VALUES
    ('moonrabbit', 0, 'barista', 'Barista', 50, '{}', '{}'),
    ('moonrabbit', 1, 'lead', 'Shift lead', 75, '{}', '{}'),
    ('moonrabbit', 2, 'boss', 'Owner', 100, '{}', '{}');
INSERT INTO `addon_account` (`name`, `label`, `shared`) VALUES ('society_moonrabbit', 'Moon Rabbit Cafe', 1);
```

QBCore, `qb-core/shared/jobs.lua`:

```lua
moonrabbit = {
    label = 'Moon Rabbit Cafe', defaultDuty = true, offDutyPay = false,
    grades = {
        ['0'] = { name = 'Barista', payment = 50 },
        ['1'] = { name = 'Shift lead', payment = 75 },
        ['2'] = { name = 'Owner', isboss = true, payment = 100 },
    },
},
```

Qbox, `qbx_core/shared/jobs.lua`: the same, with number keys: `[0] =`, `[1] =`, `[2] =`.

Give the cafe to a player: `/setjob <id> moonrabbit 2`

## Work in the cafe

Guests and workers are players. No NPC guests.

**Worker:** only players with the cafe job. Press E at the staff lockers in the storage room to start or end a shift. New orders hang as slips at the top right.

- **Coffee**: press E at the espresso machine, press E again when the moon is filled to the gold line, carry the cup to the till.
- **Cake**: knead at the work table in the kitchen, put the tin in the oven, take the cake out before it burns (you can make a coffee in between), carry it to the till.

**Guest:** press E in front of the till, choose up to three things, a tip, and cash or card. Board 1 of the menu holds the drinks, board 2 the cakes; a line without a price cannot be ordered. The finished order stands on the counter, E puts it into the inventory. Nobody on shift: the till is closed.

| `Config.Job` | |
|---|---|
| `Enabled` | `false` switches the job off |
| `Name` | framework job of the cafe |
| `BossGrade` | from this grade on: menu, cash box and staff on the office computer |
| `WorkerShare` | part of the price for the worker, `0.0` to `1.0`; the rest goes to the company account |
| `Items` | item names, see "Items" |
| `Fills` | thirst or hunger of one item, in percent |

`exports['ns-moonrabbit-cafe']:isOnShift(source)` tells if a player works.

### Money

The guest pays when the order is sent, the server takes the price from the menu. The price goes to the company account of the job when the order is served. The worker gets the tip in cash, the salary comes from your framework. Set `WorkerShare` if the worker should also get a part of the price.

An order that nobody makes in 10 minutes, or that is open when the last worker leaves, is paid back; a guest who is offline gets the money on the next visit.

**Company account:** `esx_addonaccount` (`society_moonrabbit`), `Renewed-Banking` or `qb-banking`, found automatically. Without one of them the cafe keeps its own cash box, which survives a restart. For another banking script add it to `ACCOUNTS` in `server/main.lua`; the file is open.

**The boss** sees the balance on the office computer and takes money out as cash. "Staff list" opens the boss menu of `esx_society`, `qbx_management` or `qb-management` to hire, promote and fire.

```lua
exports['ns-moonrabbit-cafe']:getCafeMoney()     -- balance of the cafe

AddEventHandler('ns-moonrabbit-cafe:server:sold', function(sale)
    -- for logs: sale = { worker, guest, name, price, tip, cafeShare }; cafeShare is already in the account
end)
```

### Items

The script needs two items: `cafe_drink` and `cafe_cake`. It prints an error at the start when one is missing. It makes them usable; a drink fills thirst, a cake fills hunger.

ESX:

```sql
INSERT INTO `items` (`name`, `label`, `weight`) VALUES
    ('cafe_drink', 'Cafe drink', 1),
    ('cafe_cake', 'Moon cake', 1);
```

ox_inventory, `data/items.lua`:

```lua
['cafe_drink'] = { label = 'Cafe drink', weight = 300, consume = 0 },
['cafe_cake'] = { label = 'Moon cake', weight = 300, consume = 0 },
```

QBCore, `qb-core/shared/items.lua`:

```lua
cafe_drink = { name = 'cafe_drink', label = 'Cafe drink', weight = 300, type = 'item', image = 'cafe_drink.png', unique = false, useable = true, shouldClose = true, description = 'From the Moon Rabbit' },
cafe_cake = { name = 'cafe_cake', label = 'Moon cake', weight = 300, type = 'item', image = 'cafe_cake.png', unique = false, useable = true, shouldClose = true, description = 'From the Moon Rabbit' },
```

## Positions

| Place | Coordinates |
|---|---|
| Street entrance | `-1018.62, -1517.29, 5.61` |
| Behind the counter | `-1014.16, -1509.71, 6.51` |
| Kitchen | `-1014.67, -1505.49, 6.51` |
| Storage | `-1010.59, -1504.34, 6.51` |
| Office | `-1012.03, -1502.29, 6.51` |
| Rabbit room | `-1008.62, -1517.61, 6.51` |
| Gallery | `-1008.62, -1517.61, 9.26` |

## Doors for door lock scripts

| Door | Model | Coordinates |
|---|---|---|
| Street, left and right leaf | `ns_cafe_door_glass` | `-1015.40, -1513.44, 6.66` and `-1013.90, -1515.57, 6.66` |
| Terrace, left and right leaf | `ns_cafe_door_glass` | `-1005.32, -1506.38, 6.66` and `-1003.82, -1508.52, 6.66` |
| Kitchen | `ns_cafe_door` | `-1013.51, -1508.00, 6.66` |
| Storage | `ns_cafe_door` | `-1012.21, -1506.44, 6.66` |
| Staff entrance | `ns_cafe_door` | `-1007.56, -1503.18, 6.66` |
| Office | `ns_cafe_door` | `-1012.41, -1504.18, 6.66` |
| Rabbit room | `ns_cafe_door` | `-1007.74, -1514.15, 6.66` |
| Toilet | `ns_cafe_door` | `-1005.61, -1512.66, 6.66` |

Tested with `AddDoorToSystem` and `DoorSystemSetDoorState`: a locked door stops the player.

## Open sign and winter decoration

`Config.Winter = true` shows the winter decoration: glass balls and lights on the moon tree, fir garlands and paper stars. Set it to `false` after the season and restart the server.

The interior has three entity sets: `open` (on by default), `closed` and `winter` (switched on by `Config.Winter`). A script can switch them on every client:

```lua
local interior = GetInteriorAtCoords(-1008.0, -1509.0, 6.5)
DeactivateInteriorEntitySet(interior, 'open')
ActivateInteriorEntitySet(interior, 'closed')
RefreshInterior(interior)
```

Show `open` or `closed`, not both: they hang in the same place.

## Work positions

Standing points for job and target scripts. Heading looks at the machine.

| Place | Coordinates | Heading |
|---|---|---|
| Espresso machine | `-1016.00, -1511.06, 6.51` | 35 |
| Filter coffee | `-1013.41, -1509.25, 6.51` | 35 |
| Till | `-1012.19, -1509.06, 6.51` | 215 |
| Mortar on the counter | `-1013.73, -1510.14, 6.51` | 215 |
| Stove and oven | `-1018.56, -1507.24, 6.51` | 35 |
| Work table | `-1017.34, -1506.38, 6.51` | 35 |
| Sink | `-1016.26, -1505.63, 6.51` | 35 |
| Fridge | `-1015.25, -1504.92, 6.51` | 35 |
| Mochi table | `-1016.28, -1506.25, 6.51` | 215 |

## Seats

Press E next to a chair, bench, sofa, bar stool, bean bag or the crescent moon to sit, and E again to stand up. Set `Config.Seats = false` if your server has its own sit script. `shared/seats.lua` lists every seat as `vector4(x, y, z, heading)`: the middle of the seat surface and the direction the guest looks.

## The rabbit on the counter

A live rabbit sits on the cake display (`NsCafe.Rabbit` in `shared/utils.lua`). Press E in front of it or behind the counter to pet it. Players nearby see it too.

## Pool side

`hei_vb_44_strm_0.ymap` puts the game's own loungers, heater and chairs behind the terrace in order and fixes them to the ground. It conflicts with other maps that change this file.
