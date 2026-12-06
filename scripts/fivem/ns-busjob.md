# ns-busjob

A bus driver job built around the real Los Santos transit network: 41 bus stops read from the game's own map files, eight lines, NPC and player passengers, live arrival boards at every shelter, an optional LED destination sign on the front of every bus, spoken stop announcements, and ten driver levels: you start on a small shuttle, and every level brings bigger buses and better pay.

Cross-framework: **ESX / QBCore / Qbox / ND_Core / ox_core / vRP / standalone**. Framework, inventory, target and SQL driver are detected at runtime.

## Features

- **Real stops.** Every stop is a GTA V bus shelter, snapped to the road it serves, with the direction of travel worked out from the game's road network. The bus has to stand still with its doors at the shelter (shelter on the right).
- **Eight lines.** Downtown, Little Seoul, Rockford Hills, Strawberry & Arena, La Mesa & Cypress, Del Perro & Vespucci, a cross-town express and an intercity line to Paleto Bay. Each line has its own colour on the map, the panel and the sign.
- **Job check.** By default only players with the framework job `bus` can drive (`Config.Access`); turn it off to open the job to everyone, or turn on `Hire` so players join / quit at the dispatcher.
- **Route map.** The dispatcher panel shows each line on a map of the city: the real roads the bus takes, every stop numbered, and the depot legs. The map fills the panel; you pick a line on an LED destination sign (arrows, the line chips under it, or the ← → keys) and the map moves to it.
- **Five buses.** Shuttle (level 1), city bus, airport bus, coach and tour bus, unlocked by level.
- **NPC passengers.** People wait at the shelter, walk to the doors and get on; others step out at their stop. More of them at rush hour. Four passenger types with their own fares.
- **Comfort.** Harsh braking, speeding and crashes with passengers on board lower comfort, and comfort raises or lowers the fares.
- **Driver card.** Heads-up type in the bottom-right corner while you drive, no box over the game: the next turn with its distance and street, the next stop, and passengers, comfort, stop number and time left. Each player can drag it anywhere, resize it or turn it off with `/bushud` (saved on their own computer). The stop status (doors open, stop requested, people waiting) shows as a small pill at the top only while it applies.
- **Pulling in made plain.** A frame the size of your bus on the road at every stop (orange, green when you stand right; the doors' side drawn white), and a line over the driver card saying what is still off: closer, further, back up, wrong side, stop completely.
- **First shift guide.** Three short steps at the top of the screen the first time: get in, pull into a stop, return to the depot. Shown once per player.
- **Pay as you go.** Each stop shows what it paid over the driver card; levelling up says which lines and buses it unlocked.
- **Same line again.** After a finished line, press **E** while the summary is up to take the same line again without walking to the dispatcher.
- **Depot return area** marked on the ground with "Park the bus here".
- **Door interlock.** The throttle is locked while the doors are open.
- **Punctuality.** Each leg has an expected time from the live ETA; a stop reached in time pays more.
- **Player passengers.** Players get on a bus on duty through its open doors and pay the fare in cash or from the bank (configurable). They can ring for the next stop and see a ride banner.
- **Live arrivals board.** Stand at a shelter while a bus on duty is coming to see which lines stop there and when the next buses arrive, worked out from where they are right now. Nothing shows while no bus is running (configurable).
- **Live map.** Buses on duty show on everyone's map.
- **LED destination sign (optional).** An in-world DUI sign on the front of every bus on duty: line number on the line colour, terminus, and the next stop. Off by default; turn it on with `Config.Sign.Enabled`.
- **Stop announcements.** A chime, a banner and, where the game's browser has a voice for the language, a spoken "Next stop".
- **Ten levels.** XP from stops, passengers and full lines. Each level adds a pay bonus and unlocks lines and buses.
- **Uniform (optional).** Turn on `Config.Uniform` and drivers change into your uniform for the shift; their own clothes come back when it ends.
- **Shift summary** at the end of every line.
- **English and Turkish** (`locales/`), easy to add more.

## Requirements

- **OneSync** (the server spawns and checks the buses).
- One supported framework: ESX / QBCore / Qbox / ND_Core / ox_core / vRP (standalone works, but nobody is paid).
- (optional) oxmysql, ghmattimysql or mysql-async: levels persist. Without SQL everything works until the next restart.
- (optional) ox_target / qb-target: set `Config.UseTarget = true` to give the dispatcher a target option. By default you walk up and press **E**.

## Installation

> **Pick the right download.** Keymaster offers this asset in two builds: GTA V (Legacy) and GTA V Enhanced. Download the one your server runs. The Enhanced build only starts on FiveM for GTAV Enhanced servers; on a normal server it fails with `does not support the current game (gta5)`.

1. Drop `ns-busjob` into your server `resources` folder.
2. Add `ensure ns-busjob` to `server.cfg` (after your framework and SQL resource).
3. Make sure the job in `Config.Access.Job` exists in your framework (QBCore / Qbox ship `bus`), or set `RequireJob = false`.
4. Restart. The tables are created on first start.

## How to drive

1. Go to the **LS Transit Depot** (bus blip, Strawberry / Pillbox) and talk to the dispatcher.
2. With `Config.Access.Hire = true`, press **Join LS Transit** the first time; **Quit** sits next to your level at the top of the panel.
3. Pick a line and a bus and press **Start shift**. The bus is brought out on a free bay.
4. Follow the GPS and the driver card (bottom right). At each stop, pull up with the doors (right side) at the shelter and stop. The stop is checked and paid on its own; the doors open and the throttle locks while people get on and off.
5. After the last stop, drive back to the depot. Stopping inside the depot area finishes the line and pays the line bonus (minus damage).

`/buscancel` ends a shift anywhere (no line bonus).

## Riding as a player

Wait at a shelter: the arrivals board shows the next buses. Get on a bus on duty while its doors are open; the fare is paid as you sit down. Press **E** to request the next stop. If you cannot pay, you are put off the bus.

## Configuration

Everything lives in `config.lua`:

| Key | What it does |
|---|---|
| `Config.Locale` | `en` or `tr` (add more in `locales/`) |
| `Config.UseTarget` | `false` = walk up and press E (3D text over the dispatcher); `true` = ox_target / qb-target option |
| `Config.Access` | `Hire`: players join / quit at the dispatcher. `RequireJob`: only one framework job may drive; with `Hire` on, joining gives that job (`Job`, `JobGrade`) and quitting sets `QuitJob` / `QuitGrade`. The job must exist in your framework. Without `Hire`, players without the job see no depot blip, and the dispatcher tells them the job is needed |
| `Config.Depots` | Dispatcher position, blip, return area, spawn bays |
| `Config.Buses` | Models and the level each one needs |
| `Config.Levels` | XP per level and pay bonus |
| `Config.Stops` | Bus position + heading and shelter of every stop |
| `Config.Lines` | Number, colour, level, allowed buses, stops |
| `Config.Stop` | Stop radius, speed, alignment, door time |
| `Config.Economy` / `Config.Xp` | Pay and XP |
| `Config.NpcPassengers` | Waiting counts, rush hours, models, passenger types |
| `Config.PlayerPassengers` | Fare, payment (`cash` / `bank`), free rides, stop request key |
| `Config.Satisfaction` | Harsh braking, speeding and crash costs |
| `Config.Live` | Map blips, ETA speed, board radius, when the arrivals board shows (`'buses'` / `'always'` / `'off'`) |
| `Config.Nav` | Turn section of the driver card on/off, look-ahead distance, update rate |
| `Config.Sign` | DUI sign on/off, distance, size and position per model |
| `Config.Announce` | Chime, voice, volume |
| `Config.Uniform` | Off by default. On: drivers wear the set clothes during a shift; their own clothes come back when the shift ends. Per character (`Male` / `Female`) list pieces by name, e.g. `jacket = { 13, 0 }` (item, colour from a clothing menu). Names: jacket, undershirt, arms, pants, shoes, mask, bag, vest, accessory, decals, hat, glasses, ears, watch, bracelet |
| `Config.GiveKeys` | Your vehicle keys script call (qb-vehiclekeys works out of the box) |

### Adding a stop or a line

Sit in a vehicle where the bus should stand, facing the way it drives, and run `/buscoords` (admin). It prints a ready line for `Config.Stops`, with the shelter 4 m to the right. Adjust the shelter position, give the stop an id, and use the id in a line's `stops`.

The route map draws the road path between stops from `html/map/routes.json`. A stop pair that is not in that file (a stop you added) is drawn as a straight line between the two stops; everything else works the same.

### Destination sign position

Sit in a bus and run `/bussign x y z [width height]` (admin) to move the sign live. It prints the line for `Config.Sign.Models`.

### Vehicle keys

qb-vehiclekeys gets the keys automatically. For any other keys script set:

```lua
Config.GiveKeys = function(vehicle, plate)
    -- your keys script's client call
end
```

## Commands

| Command | Who | What |
|---|---|---|
| `/buscancel` | driver | End the shift anywhere |
| `/bushud` | anyone | Move, resize or hide the driver card |
| `/buscoords` | admin | Print a stop / position line |
| `/bussign x y z [w h]` | admin | Move this bus's destination sign |
| `/busxp <id> <xp>` | admin / console | Set a driver's XP |
| `/buslevel <level> [id]` | admin / console | Jump to a level (its XP threshold) for testing; without an id, yourself |

Admin = `Config.AdminGroup` (default `admin`). On FiveM ACE setups make sure the group has `add_ace group.admin admin allow`.

## Exports (server)

```lua
exports['ns-busjob']:isOnShift(source)        -- boolean
exports['ns-busjob']:getDriverLevel(source)   -- number | nil
exports['ns-busjob']:addXp(source, xp)        -- boolean
```

## Notes

- Without a database nothing persists across restarts (a warning is printed).
- Buses are spawned by the server (`CreateVehicleServerSetter`) and deleted when the shift ends, the driver leaves for 3 minutes, disconnects or the resource stops.
- NPC passengers are local to the driver; other players see the counts, not the walkers.
- Other bus jobs: QBCore / Qbox ship `qb-busjob` on the same `bus` job. Run one bus job: stop `qb-busjob` (or give ns-busjob its own job in `Config.Access.Job`), or both react to the same players and keys.
- Vehicle blacklists: if another resource blocks or removes vehicle models (for example `Config.BlacklistedVehs` in qb-smallresources, or an anti-cheat entity filter), keep the bus models out of it: `rentalbus`, `bus`, `airbus`, `coach`, `tourbus` (or the ones you set in `Config.Buses`). A blocked model fails to spawn; a bus removed mid-shift ends the shift 30 s later.

Docs: https://nativescripts.com/docs/
