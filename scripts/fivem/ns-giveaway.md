# ns-giveaway

Giveaways for ESX, QBCore and Qbox. Staff sets everything up in an in-game panel; players get a scratch card on screen and watch the winner appear under the foil.

## Install

1. Put `ns-giveaway` in your resources.
2. In `server.cfg`, after your framework, oxmysql and inventory: `ensure ns-giveaway`
3. Give staff access. ESX groups and QBCore / Qbox permissions `admin`, `superadmin` and `god` already have it. For anyone else:
   ```
   add_ace group.admin ns-giveaway.admin allow
   ```
   The list is in `server/sv_config.lua`.
4. Check `Config.Vehicle.Garage` in `config.lua` before you give away a vehicle: the names must exist on your server. On QBCore and Qbox the panel only offers vehicles from the framework's own list (`shared/vehicles.lua`); add your add-on cars there first.
5. Choose the language with `Config.Locale` (`en` or `tr`).

The database tables are created on the first start. Times in the panel are the **server's** clock; the panel shows it.

## Commands

| Command | Who | What |
|---|---|---|
| `/giveaway` | everyone | live and upcoming giveaways, prizes waiting, notification setting |
| `/giveawayadmin` | staff | admin panel |
| `F7` | everyone | enter the giveaway on screen (can be changed in the FiveM key bindings) |

## What staff can set

- **Prizes:** money, items, weapons, vehicles, or a custom prize from your own script. Every winner gets all of them, each place gets its own, or one is picked at random.
- **When:** now, one date and time, chosen weekdays at one or more times, or a loop (every N minutes or hours, with optional hours of the day and a number of runs).
- **Who:** job (grade, on duty), gang, permission group, server ID range, chosen players, time online, area, money, item. Each condition lets players in or keeps them out, and either all must match or one is enough.
- **Entry:** players press a key, or everyone eligible is entered automatically.
- **More:** extra cards for groups, a break for recent winners, staff excluded, minimum entries, must be online for the draw, four card colours.

A permission group is an ESX group or an ACE of that name. A cfx.re group is not an ACE by itself; this makes `vip` work:

```
add_ace group.vip vip allow
```

Editing a giveaway does not move its next date unless you change the schedule, and a round that is already open ends with its old settings.

## Prizes and the database

Every win is stored before it is handed over, so a restart cannot pay it twice.

- The player is offline or their inventory is full: the prize waits in `/giveaway`.
- Nobody can tell whether it arrived (for example a custom prize that never answered): it shows as **Check this** in the panel's history, and staff decides. The other prizes of that win can still be collected.
- The database stops answering: the draw waits and tries again. Nothing is paid before the schedule is saved.
- The server was down at the planned time: the giveaway still runs up to 15 minutes late (`ConfigServer.LateMinutes`), plus its entry time. A round that was open during a restart opens again, without its entries.
- The winner switched to a character that could not have entered: the prize waits for the one that did.

## For other resources (server)

```lua
exports['ns-giveaway']:Start(id)    -- true when the giveaway opened
exports['ns-giveaway']:IsLive(id)   -- bool

AddEventHandler('ns-giveaway:started', function(id, runId, title) end)
AddEventHandler('ns-giveaway:won', function(source, identifier, id, prizes) end)  -- source is nil when offline
```

A custom prize is one line in `ConfigServer.CustomPrizes` and a server event in your script:

```lua
AddEventHandler('my-vip:addDays', function(source, amount, done)
    done(GiveVip(source, amount))   -- true = received, false = keep it waiting
end)
```

## Tests

`tests/` is for development and can be left out of a release. `node tests/check.js` checks syntax and text keys, `tests/run.lua` simulates a server, `tests/preview/` shows the UI in a browser.
