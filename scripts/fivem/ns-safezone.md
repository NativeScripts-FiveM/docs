# ns-safezone

Safe zones for RP and PvP servers. Damage is blocked on the server, so a modified client cannot shoot into a zone. Players can pass through each other, vehicles are speed limited, and leaving a zone gives a short protection window. Admins draw new zones in game.

Cross-framework: **ESX / QBCore / Qbox / ND_Core / ox_core / vRP / standalone** — the framework is detected at runtime.

## Features

- **Circle and polygon zones** — 2D, so a player is inside at any height (rooftops, tunnels, the air above); in `config.lua`, or drawn in game with `/safezone` (saved to `data/zones.json`, no restart needed).
- **Server-side damage block** — `weaponDamageEvent` and `explosionEvent` are cancelled for protected players and vehicles. The server reads player positions itself; the client never tells it which zone it is in.
- **No weapons** — players cannot hurt each other inside the zone: player damage is off, melee and drive-by are blocked. Left click stays free, so other scripts that use it keep working. A per-zone weapon blacklist locks attack and aim completely while a listed weapon is in hand.
- **God mode** — the player and their vehicle take no damage.
- **RP rules** — per zone: **no run-over damage** (vehicles do not hurt players on foot), **no knockdown** (players do not ragdoll when hit or pushed), **no vehicles** (drivers are pushed back out; exempt jobs can drive in) and **holster weapons** (the weapon in hand is put away on entering).
- **VDM log** — a vehicle that hits a player on foot inside a zone is written to the server console and, if set, a Discord webhook (`Config.Server.VdmWebhook` in `config_server.lua`, a server-only file). The server reads the hit from the game's own damage event (run-over or rammed), so a player cannot fake a log. The driver gets a warning. Other scripts can listen to the server event `ns-safezone:server:vdmLogged` (driver, victim, zoneId).
- **Ghosting** — three separate switches: player ↔ player, vehicle ↔ vehicle, player ↔ vehicle. Group mates keep player ↔ vehicle collision (hook: `Config.IsGroupMate`). Other players can be shown see-through.
- **Speed limit** — max vehicle speed in km/h per zone.
- **Sprint multiplier** — faster running inside the zone.
- **Exit protection** — N seconds of protection after leaving a zone. Firing ends it at once.
- **Combat tag** — a player who just damaged someone is not protected by a zone for N seconds (stops "shoot and run into the zone").
- **Bypass** — by ACE or job (for example police in RP).
- **Exempt jobs per zone** — list jobs (for example `police, ambulance`) that ignore one zone's rules while the zone still protects everyone else.
- **Active hours** — a zone can be on only between two hours of the server clock (for example 22:00 to 06:00, past midnight works). Outside those hours its rules, walls and HUD are off.
- **Custom messages** — each zone can have its own enter and leave text.
- **Routing buckets** — zones only work in the buckets you list.
- **Zone HUD** — shows the zone name and the player's state: protected, in combat (with a countdown), or the exit protection countdown. Six styles: `pill` (translucent pill, bottom centre), `minimal` (icon and text only), `banner` (two-line card, top centre), `side` (tab on the left edge), `radar` (one line above the minimap), `stamp` (outlined badge, top right), or off. Set the default with `Config.UI.Indicator`; admins can switch it in game from the editor's zone list, and that choice is saved.
- **Enter / leave notifications** — the game's own bottom-left feed by default (`Config.UI.Notifications = 'gta'`), or your framework's notification (`'framework'`), or none (`false`).
- **Visible zone boundary** — a see-through sphere (circle zones) or see-through walls (polygon zones) show players where the zone ends. Set colour, draw distance and wall height in `Config.UI.Boundary`, or turn it off with `Config.UI.Boundary.Enabled = false`.
- **Follows your server's UI colour** — the accent comes from `Config.UI.accent`, else from ox_lib's theme.
- **RP / PvP presets** — `Config.Mode` picks the defaults; any zone can override any rule.

## Requirements

- **OneSync** (the damage block uses OneSync game events and server-side entity reads)
- One supported framework: ESX / QBCore / Qbox / ND_Core / ox_core / vRP (or standalone)
- (optional) ox_lib — used for notifications if present

## Installation

> **Pick the right download.** Keymaster offers this asset in two builds: GTA V (Legacy) and GTA V Enhanced. Download the one your server runs. The Enhanced build only starts on FiveM for GTAV Enhanced servers; on a normal server it fails with `does not support the current game (gta5)`.

1. Drop `ns-safezone` into your server `resources` folder.
2. Add `ensure ns-safezone` to `server.cfg`.
3. Give admins access to the editor:
   ```cfg
   add_ace group.admin ns-safezone.admin allow
   ```
4. (optional) Let a group ignore all zone rules:
   ```cfg
   add_ace group.admin ns-safezone.bypass allow
   ```

## Editor

Type `/safezone` to open the editor. The camera rises high above you and looks straight down, so the whole screen becomes a map with every zone drawn on it. A sidebar on the left lists the zones with how many players are inside.

- **Pick a zone** in the list or click it on the map: the camera glides to it and the sidebar shows its area, players inside and its settings, with **Go there** and **Delete** (zones made in game).
- **Zone settings** — change the name, the colour (boundary walls, editor map and map blip; the list is `Config.ZoneColors`), the wall intensity (0–60 %, 0 hides the walls of that zone), each rule (invincible, no weapons, ghosting, fast sprint, speed limit, exit protection), the exempt jobs, the active hours, the enter / leave messages and the map blip, then press **Save**. The map blip has two parts you set one by one: the **area** (the filled circle, circle zones only: colour and opacity) and the **icon** (symbol, colour, size, name, and whether it shows on the minimap only when close). The colour and symbol lists are `Config.BlipColors` and `Config.BlipSprites`. The change reaches every player at once. It works on `config.lua` zones too: the settings are saved to `data/zones.json` and `config.lua` is not changed.
- **Edit the shape** — while a zone's settings are open, drag its corners on the map. Click a **+** between two corners to add a corner there, right-click a corner to remove it (a zone keeps at least 3). A circle has a centre handle (move) and an edge handle (radius).
- **Reset in-game changes** — a `config.lua` zone that was changed in game shows **Reset in-game changes**. It drops every in-game change and the zone goes back to how `config.lua` makes it.
- **New zone** — give it a name (shown on the HUD, the map blip and the zone list; the id is made from it, `Legion Square` → `legion_square`). Then click around the area on the map to place its corners. A dashed line follows the cursor with the length of the next edge. Click corner 1 to close the shape, then **Save zone**. For a circle, click **Draw a circle instead**: click the centre, then click the edge.
- Drag the map to move the camera, scroll to zoom. Right-click or **Undo** removes the last corner. Esc goes back, and closes the editor from the list.
- The white dot is your character.

You can also walk the corners on foot. While you walk to the next corner, a small bar at the bottom of the screen shows the polygon and its corner count. A circle zone can also be made on foot with `/safezone circle`.

The same actions work as chat commands:

| Command | What it does |
|---|---|
| `/safezone` | Opens the editor panel |
| `/safezone circle <id> <radius>` | Creates a circle zone centred on you |
| `/safezone poly <id>` | Starts a polygon |
| `/safezone point` | Adds your position as the next corner |
| `/safezone finish` | Saves the polygon (3+ corners) |
| `/safezone cancel` | Drops the polygon you are drawing |
| `/safezone delete <id>` | Deletes an editor zone |
| `/safezone list` | Lists every zone |
| `/safezone show` | Shows / hides zone borders around you |

Zones from `config.lua` cannot be deleted in game; edit them in the file.

## Exports

Server:

```lua
exports['ns-safezone']:isInSafezone(src)      -- boolean
exports['ns-safezone']:getPlayerZone(src)     -- zone id or nil
exports['ns-safezone']:isProtected(src)       -- boolean (zone god mode, exit protection, combat tag)
exports['ns-safezone']:getPlayersInZone(id)   -- { src, ... }
exports['ns-safezone']:getZones()             -- { { id, label, type, center, source }, ... }
```

Client:

```lua
exports['ns-safezone']:isInSafezone()         -- boolean
exports['ns-safezone']:getCurrentZone()       -- zone id or nil
exports['ns-safezone']:isProtected()          -- boolean
```

Events: `ns-safezone:client:entered` / `ns-safezone:client:left` (zone id), server `ns-safezone:server:zoneChanged` (src, newId, oldId).

State bags (read-only, set by the server): `Player(src).state.nsSafezone` (zone id or `false`), `nsSafezoneTagged`, `nsSafezoneProtected`.

Docs: https://nativescripts.com/docs/
