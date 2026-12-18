# ns-killfeed

Server-verified PvP killfeed for FiveM: weapon icons, headshot and distance, kill streaks, crew tags and name colours, and a "you killed" popup for the killer.

Cross-framework: **ESX / QBCore / Qbox / ND_Core / ox_core / vRP / standalone** — the framework is detected at runtime.

## How a kill is detected

1. The victim's client reports only "I died" (plus whether the last hit was on the head).
2. The server reads the killer and weapon from its own copy of the victim ped (`GetPedSourceOfDeath`, `GetPedCauseOfDeath`) and checks the ped is really dead.
3. With `Config.VerifyDamage`, the killer is credited only if the server saw that player hit the victim (`weaponDamageEvent`) or cause an explosion inside `Config.VerifyWindow` seconds. A modified client cannot blame a player who never hit the victim and caused no explosion near them.
4. Only player-vs-player kills get a row. Deaths to NPCs, falls, suicides and kills that fail the check in step 3 show nothing (the `onKill` event still fires).
5. A player in QBCore / Qbox last stand counts as one kill: finishing them on the ground adds no second row.
6. The row goes to the players `Config.Visibility` selects (default: the victim's routing bucket).

The client runs no thread while the player is alive.

## Styles and player settings

Each player picks their own look with `/killfeed` (command name in `Config.SettingsCommand`). Saved on the player's PC (client KVP). The feed and the kill popup are styled separately.

- **Feed styles:** Strip (dark plate, hairline edge), Blade (angled plates, killer plate takes the killer colour), Ghost (no plate, type on a soft fade), Capsule (round plate, weapon in a dark core), Stack (two lines, killer over victim), Edge (killer colour as a side stripe). New players start on `Config.DefaultFeedStyle`.
- **Popup styles:** Classic (name with detail chips), Banner (angled bar), Cinematic (large name between two lines), Medal (emblem with the streak count), Ticker (slim bar with a timer line), Minimal (one small line). New players start on `Config.DefaultPopupStyle`.
- **Colours:** every part of the feed (your rows, names, weapon, streak badge, headshot marker, distance) and of the popup (accent, name, streak, headshot, details) can be recoloured with a colour picker (shade, hue, hex or a preset). Unchanged parts keep the style's own colour or the server theme colour (`Config.ThemeColour`).
- **Details:** distance, headshot marker, crew tags.
- **Kill popup extras:** DOUBLE / TRIPLE / QUAD / PENTA KILL and spree titles (5, 10, 15, 20 kills) replace the popup label.
- **Sound:** synthesised kill, headshot, multikill, spree and death sounds (no audio files), on/off and volume per player.
- **Layout:** feed and popup on/off and size (70-150 %) each, 3/4/5/6/8 rows, drag the feed and the popup anywhere while the menu is open.

## Who sees a kill

`Config.Visibility`:

| Value | Who gets the row |
|---|---|
| `'bucket'` | Every player in the victim's routing bucket (default) |
| `'all'` | Every player on the server |
| `'radius'` | Players in the same bucket within `Config.Radius` metres of the victim, plus killer and victim |
| `'involved'` | Only the killer and the victim |

A player who turns the feed off in the menu only receives rows they are part of (for the popup and sounds), so hidden feeds cost no network traffic.

## Crew tags

With `Config.CrewTags = 'auto'` the tag comes from **ns-crew** (crew tag), then **ns-squad** (squad name, 8 characters). `'ns-crew'` or `'ns-squad'` uses only that one, `'none'` turns it off. A tag set with `SetPlayerDecor` always wins.

## Discord log

Add the webhook to `server.cfg` (not `config.lua`: that file reaches every client):

```
set ns_killfeed_webhook "https://discord.com/api/webhooks/..."
```

Kills are sent in one message every 5 seconds (up to 20 lines) to stay under Discord's rate limit.

## Test command

`/testkillfeed [count]` (name in `Config.TestCommand`) sends sample kills to the caller only: other players' kills, your own kills with multikill titles, and your death. ACE-restricted:

```
add_ace group.admin command.testkillfeed allow
```

## Requirements

- OneSync (required for the server-side ped natives)
- One supported framework, or standalone

## Installation

1. Drop `ns-killfeed` into your server `resources` folder.
2. Add `ensure ns-killfeed` to `server.cfg`, after your framework.

## Configuration

| Key | Default | Meaning |
|---|---|---|
| `NameSource` | `'fivem'` | `'character'` = framework character name, `'fivem'` = FiveM name |
| `VerifyDamage` | `true` | Credit a killer only after a server-seen hit |
| `VerifyWindow` | `10` | Seconds a hit stays valid |
| `StreakMin` | `2` | Streak badge shows from this count |
| `MultiKillWindow` | `4` | Seconds between kills that still count as one multikill |
| `Visibility` | `'bucket'` | `'bucket'`, `'all'`, `'radius'`, `'involved'` (see above) |
| `Radius` | `300` | Metres, for `'radius'` |
| `CrewTags` | `'auto'` | `'auto'`, `'ns-crew'`, `'ns-squad'`, `'none'` |
| `TestCommand` | `'testkillfeed'` | Admin test command; `''` turns it off |
| `RowLifetime` | `7000` | Milliseconds a row stays |
| `MaxRows` | `6` | Default rows on screen |
| `DefaultFeedStyle` | `'strip'` | `'strip'`, `'blade'`, `'ghost'`, `'pill'`, `'stack'`, `'edge'` |
| `DefaultPopupStyle` | `'classic'` | `'classic'`, `'banner'`, `'cinematic'`, `'medal'`, `'ticker'`, `'minimal'` |
| `ThemeColour` | `'crimson'` | Menu, popup and streak colour: `'crimson'`, `'acid'`, `'gold'`, `'ember'`, `'pink'`, `'violet'`, `'ice'`, `'cyan'`, `'mono'` |
| `SettingsCommand` | `'killfeed'` | Opens the player menu |
| `Messages.multiKill` | `DOUBLE KILL` … `PENTA KILL` | Popup title for 2, 3, 4, 5+ quick kills |
| `Messages.sprees` | 5/10/15/20 | `{ kills, title }` pairs for streak milestones |

## Server API

```lua
-- Crew tag (max 8 chars) and name colour; nil clears.
exports['ns-killfeed']:SetPlayerDecor(source, 'NS', '#f5c542')

-- Current kill streak.
local streak = exports['ns-killfeed']:GetStreak(source)

-- Push a custom row (game modes). bucket: routing bucket; -1 = everyone; nil = the victim's bucket.
exports['ns-killfeed']:Push({
    killer = { id = killerSrc, name = 'Alpha' },
    victim = { id = victimSrc, name = 'Bravo' },
    weapon = 'WEAPON_PISTOL', headshot = true, distance = 24, streak = 3, multi = 2,
}, bucket)
```

Server event fired for every detected kill (killer is `nil` for suicides and world deaths):

```lua
AddEventHandler('ns-killfeed:server:onKill', function(killer, victim, weaponHash, headshot, distance) end)
```

## Building the NUI

`html/` is committed, so the resource runs as shipped. After editing `ui/src/`:

```
cd ui
npm install
npm run build
```

`npm run dev` opens a browser test bench (`http://localhost:8790`): a dock with every kill case (headshot, world death, long/Turkish/XSS names, streaks, bursts), auto kills, game-scene backdrops, the settings menu (saved to localStorage instead of KVP) and server config. Keys: K kill, M my kill, D my death, O settings, H hide dock. The bench is not part of the built NUI.

Docs: https://nativescripts.com/docs/
