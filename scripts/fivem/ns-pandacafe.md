# Panda Cafe (ns-pandacafe)

A panda cafe for FiveM (GTA V) with its own job: bubble tea, panda buns and three baby pandas to feed. A cafe business for one of your players, with staff, a live menu on the wall, a menu editor and a cash box on the office computer. The job needs a framework (ESX, QBCore, Qbox, ND, ox_core).

Tested on ESX, QBCore and Qbox. ND and ox_core are supported but UNTESTED.

## Location

Del Perro Pier, Los Santos, over two floors. The front door is on the beach, a second door opens onto the pier deck.

```lua
vector3(-1673.30, -989.22, 7.20)     -- corner of the building at the beach
```

## Rooms

- Hall with the counter, tables, a swing and the giant sleeping panda, which is also a sofa
- Playpen with three baby pandas: Bao, Dango and Pudding
- Kitchen, storage, nursery, office and toilet
- Gallery over the hall, and a terrace

## Installation

1. Put `ns-pandacafe` into your resources folder.
2. Add `ensure ns-pandacafe` to your server config, after your framework.
3. Add the job (see "Job") and the three items (see "Items").
4. Restart the whole server.
5. Give the boss grade to the player who gets the cafe.

**Do not start or restart this resource while players are online.** Loading new map models into a running game can crash the players near it.

**GTA V Legacy only.** The Enhanced client currently crashes with every new interior added by a resource. This is a Cfx issue. On the Cfx.re portal, pick the GTA V (Legacy) download, not the Enhanced one.

It replaces the building `sm_22_build_01` on the pier with the models, collision and far-away versions around it, so it conflicts with other maps that change the same part of the pier or the beach in front of it. The script also hides the recycling bins, bike racks and weeds of the game at the beach entrance.

## Menu boards

The three boards over the counter show a live menu. The boss presses E at the office computer and edits names, notes and prices, or starts from a ready menu. Saving changes the boards for every player, and the menu survives a server restart. Board 1 is tea, board 2 buns, board 3 bamboo for the pandas. A line without a price cannot be ordered.

Who can edit: the boss of the cafe job, and players with the ace in `Config.ManagerAce`:

```cfg
add_ace group.admin ns-pandacafe.manager allow
```

Ready menus are in `Config.Templates`. Server exports:

```lua
exports['ns-pandacafe']:setManager(source, true)     -- let this player edit until they leave; false takes it back
exports['ns-pandacafe']:getPrice('Taro milk tea')    -- price of a line, nil when it is not on the menu
exports['ns-pandacafe']:getMenu()                    -- { boards = { { title, rows = { { name, note, price } } } } }
exports['ns-pandacafe']:setMenu(menu)                -- same shape, returns false when it is not valid
```

The server event `ns-pandacafe:server:menuChanged` runs with the new menu after every change.

## Job

The cafe is a normal framework job called `pandacafe`. Add it once, then give grade 2 to the player who runs the cafe. That player hires the staff.

ESX:

```sql
INSERT INTO `jobs` (`name`, `label`) VALUES ('pandacafe', 'Panda Cafe');
INSERT INTO `job_grades` (`job_name`, `grade`, `name`, `label`, `salary`, `skin_male`, `skin_female`) VALUES
    ('pandacafe', 0, 'staff', 'Tea maker', 50, '{}', '{}'),
    ('pandacafe', 1, 'lead', 'Shift lead', 75, '{}', '{}'),
    ('pandacafe', 2, 'boss', 'Owner', 100, '{}', '{}');
INSERT INTO `addon_account` (`name`, `label`, `shared`) VALUES ('society_pandacafe', 'Panda Cafe', 1);
```

QBCore, `qb-core/shared/jobs.lua`:

```lua
pandacafe = {
    label = 'Panda Cafe', defaultDuty = true, offDutyPay = false,
    grades = {
        ['0'] = { name = 'Tea maker', payment = 50 },
        ['1'] = { name = 'Shift lead', payment = 75 },
        ['2'] = { name = 'Owner', isboss = true, payment = 100 },
    },
},
```

Qbox, `qbx_core/shared/jobs.lua`: the same, with number keys: `[0] =`, `[1] =`, `[2] =`.

Give the cafe to a player: `/setjob <id> pandacafe 2`

## Work in the cafe

Guests and workers are players. No NPC guests.

**Worker:** press E at the shelves in the storage room to start or end a shift. The orders and the state of the kitchen are at the top right.

- **Bubble tea**: cook tapioca pearls (40 seconds, enough for six cups), then shake the tea: press E when the pearl rolls over a hole. Three good presses out of four make the tea.
- **Panda buns**: shape four buns, put the tray in the steamer (45 seconds) and take them out within 25 seconds. They go into the display at the till, which holds twelve, so a bun order is served at once.
- **Bamboo**: ordered at the till like a bun, served at once.
- **Milk**: warm a bottle in the nursery and feed a baby panda.

**Guest:** press E in front of the till, choose up to three things, a tip, and cash or card. The finished order stands on the counter, E puts it into the inventory. Nobody on shift: the till is closed.

**Baby pandas:** Bao, Dango and Pudding get hungry over 30 minutes. A guest feeds them over the glass with a bamboo stick, a worker with a bottle.

| `Config.Job` | |
|---|---|
| `Enabled` | `false` switches the job off |
| `Name` | framework job of the cafe |
| `BossGrade` | from this grade on: menu, cash box and staff on the office computer |
| `WorkerShare` | part of the price for the worker, `0.0` to `1.0`; the rest goes to the company account |
| `Items` | item names, see "Items" |
| `Fills` | thirst or hunger of one item, in percent |

`exports['ns-pandacafe']:isOnShift(source)` tells if a player works.

### Money

The guest pays when the order is sent, the server takes the price from the menu. The price goes to the company account when the order is served. The worker gets the tip in cash, the salary comes from your framework.

An order that nobody makes in 10 minutes, or that is open when the last worker leaves, is paid back; a guest who is offline gets the money on the next visit. A finished order waits 30 minutes on the counter; after that, or after a restart of the resource, it is gone and is not paid back.

**Company account:** `esx_addonaccount` (`society_pandacafe`), `Renewed-Banking` or `qb-banking`, found automatically. Without one of them the cafe keeps its own cash box, which survives a restart. For another banking script add it to `ACCOUNTS` in `server/main.lua`.

**The boss** sees the balance on the office computer and takes money out as cash. "Staff list" opens the boss menu of `esx_society`, `qbx_management` or `qb-management`.

```lua
exports['ns-pandacafe']:getCafeMoney()     -- balance of the cafe

AddEventHandler('ns-pandacafe:server:sold', function(sale)
    -- for logs: sale = { worker, guest, name, price, tip, cafeShare }; cafeShare is already in the account
end)
```

### Items

The script needs three items: `panda_tea`, `panda_bun` and `panda_bamboo`. Tea fills thirst, a bun fills hunger, bamboo is for the baby pandas.

ESX:

```sql
INSERT INTO `items` (`name`, `label`, `weight`) VALUES
    ('panda_tea', 'Bubble tea', 1),
    ('panda_bun', 'Panda bun', 1),
    ('panda_bamboo', 'Bamboo stick', 1);
```

The pictures of the three items are in `item_images/`. Copy them to the picture folder of your inventory (ox_inventory: `web/images`, qb-inventory: `html/images`).

ox_inventory, `data/items.lua`:

```lua
['panda_tea'] = { label = 'Bubble tea', weight = 300 },
['panda_bun'] = { label = 'Panda bun', weight = 200 },
['panda_bamboo'] = { label = 'Bamboo stick', weight = 100 },
```

ox_inventory on ND or ox_core: these frameworks have no usable items of their own, so the inventory does it. Use these two lines for tea and bun instead:

```lua
['panda_tea'] = { label = 'Bubble tea', weight = 300, consume = 1, client = { status = { thirst = 250000 }, anim = { dict = 'mp_player_intdrink', clip = 'loop_bottle' }, usetime = 3500 } },
['panda_bun'] = { label = 'Panda bun', weight = 200, consume = 1, client = { status = { hunger = 250000 }, anim = { dict = 'mp_player_inteat@burger', clip = 'mp_player_int_eat_burger' }, usetime = 3500 } },
```

QBCore, `qb-core/shared/items.lua`:

```lua
panda_tea = { name = 'panda_tea', label = 'Bubble tea', weight = 300, type = 'item', image = 'panda_tea.png', unique = false, useable = true, shouldClose = true, description = 'From the panda cafe' },
panda_bun = { name = 'panda_bun', label = 'Panda bun', weight = 200, type = 'item', image = 'panda_bun.png', unique = false, useable = true, shouldClose = true, description = 'From the panda cafe' },
panda_bamboo = { name = 'panda_bamboo', label = 'Bamboo stick', weight = 100, type = 'item', image = 'panda_bamboo.png', unique = false, useable = false, shouldClose = true, description = 'Feed a baby panda' },
```

## Lights

Every room has a light switch next to its door, the hall has two. Press E in front of it to turn the lamps on or off for everybody. All players can use the switches, and all lamps are on after a restart.

## Seats

Press E next to a chair, the big panda or the swing to sit, and E again to stand up. Set `Config.Seats = false` if your server has its own sit script.
