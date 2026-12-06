# ns-weazelnews

A news reporter job for FiveM. Reporters take stories from the editor, drive the news van to the scene, and come back with photos, footage or an interview. Every shot is scored. Real police and EMS calls turn into tips. Reporters also write articles with real screenshots, and everyone on the server reads them in the paper.

Cross-framework: **ESX / QBCore / Qbox / ND_Core / ox_core / vRP / standalone** — framework, money and SQL driver are detected at runtime.

## Features

- **Stories from the editor** — photo, video and interview assignments across the map, unlocked by reporter level.
- **Scored work** — photos are scored on framing, distance and different angles; video on time the scene stays in frame; interviews on the questions you pick (the server picks and scores the questions).
- **Scenes** — crashes, car fires, a premiere, a protest, a witness and an officer, spawned only for the reporter who has the story.
- **News crews** — two reporters team up in the newsroom's Crew tab: the anchor does the interview, the camera operator films the scene and takes the photos. A crew takes live stories where every member does their own part at the same scene; the chyron shows who is done. The crew delivers together and splits the pay evenly, with a crew bonus (+50%, `Config.Crew.Bonus`). Each member needs the job, their role's item and must stand at the editor to take and deliver.
- **Dispatch tips** — calls from ps-dispatch, cd_dispatch or core_dispatch become tips any reporter can chase. Other scripts can add tips with an export.
- **Equipment** — shoulder news camera, photo camera and hand microphone, with a real viewfinder: mouse aim, wheel zoom, shutter, REC timer.
- **The paper** — articles with a headline, section, text and up to 6 pictures. Pictures come from the reporter's own photos (real screenshots) or pasted image links from allowed hosts. Editors pin and remove.
- **Readers react** — likes and read counts on every article. The first time an article reaches the like goal, its author gets a bonus (`Config.Articles.Popular`), even when offline.
- **Newspaper stands** — the newspaper boxes all over the map open the paper: walk up and press **E** (`Config.Stands`).
- **News van** — taken and returned at the newsroom garage, unlocked and with keys from qbx_vehiclekeys, qb-vehiclekeys, wasabi_carlock, qs-vehiclekeys or mk_vehiclekeys (`Config.Van.Keys`, or your own `Config.Van.GiveKeys`). A deposit (`Config.Van.Deposit`) is paid back on return by the van's condition; a wreck keeps it, and one character gets one van per `Config.Van.Cooldown`.
- **Levels and pay** — XP per story, five levels with a pay bonus.
- English and Turkish included; add a language by copying `locales/en.lua`.

## Requirements

- One supported framework: ESX / QBCore / Qbox / ND_Core / ox_core / vRP (or standalone)
- (optional) oxmysql, ghmattimysql or mysql-async — keeps levels, photos and articles across restarts
- (optional) screenshot-basic (citizenfx) + an upload host — real photos for articles
- (optional) ps-dispatch, cd_dispatch or core_dispatch — tips

## Installation

> **Pick the right download.** Keymaster offers this asset in two builds: GTA V (Legacy) and GTA V Enhanced. Download the one your server runs. The Enhanced build only starts on FiveM for GTAV Enhanced servers; on a normal server it fails with `does not support the current game (gta5)`.

1. Drop `ns-weazelnews` into your server `resources` folder.
2. Add `ensure ns-weazelnews` to `server.cfg` (after your framework, SQL resource and screenshot-basic).
3. Make sure the job in `Config.Access.Job` exists (QBCore ships `reporter`; on ESX create it or change the name). Set `RequireJob = false` to open the job to everyone.
4. Tables are created on first start.

## Items

With `Config.Items.Enabled = true` (default) the tools are usable items: using one takes it out or puts it away, and the commands only work while you carry it. The editor hands out the missing ones (`Config.Items.Kit`): one free set per character per day (`Config.Items.FreeEvery`, kept in the database), after that each lost tool costs `Config.Items.ReplaceCost`. Keep those prices above what any shop pays for the items. Dropping a tool while holding it puts the prop away.

| Item | Tool |
|---|---|
| `newscam` | News camera (video) |
| `newsphoto` | Photo camera |
| `newsmic` | Microphone |

QBCore ships `newscam` and `newsmic`. Add `newsphoto` to `qb-core/shared/items.lua`:

```lua
newsphoto = { name = 'newsphoto', label = 'Photo Camera', weight = 100, type = 'item', image = 'newsphoto.png', unique = true, useable = true, shouldClose = true, description = 'A camera for press photos' },
```

On ESX add the three items to the `items` table; on ox_inventory add them to `data/items.lua` with `server = { export = ... }` or keep `Enabled = false` and use the commands. Running QBCore's stock `qb-newsjob` next to this script registers the same items twice — stop it.

## Photo uploads

Set the host in **`config_server.lua`** (server only — never put keys in `config.lua`, it is sent to every player):

| Provider | Notes |
|---|---|
| `fivemanage` | Recommended. Permanent links. Add your API key. |
| `discord` | A channel webhook. Discord attachment links expire after about a day, so old articles lose their pictures. |
| `custom` | Any host that takes a multipart upload and answers JSON (`Url`, `Field`, `Headers`, `UrlPath`). |
| `none` | Default. Photos still count for stories; articles use pasted image links. |

Pasted links must be `https` and on `Config.Articles.ImageHosts`.

## Commands

| Command | Who | What |
|---|---|---|
| `/news` | everyone | Open the paper (or press **E** at any newspaper box) |
| `/newscam` | reporters | News camera (video) |
| `/newsphoto` | reporters | Photo camera |
| `/newsmic` | reporters | Microphone |
| `/newscancel` | reporters | Drop the current story |
| `/newscoords` | admin | Print a `vector4` for where you stand |
| `/newsxp <id> <xp>` | admin | Set a reporter's XP |

With a camera in hand: **right mouse** looks through it, **mouse wheel** zooms, **left mouse** takes a photo or starts / stops recording, **G** switches the on-air overlay (also before raising the camera, `Config.Viewfinder.OverlayKey`), **right mouse** or **Backspace** lowers it.

Admin commands check `Config.AdminGroup` through the framework — no ACE setup needed.

## Exports

```lua
-- server
exports['ns-weazelnews']:addTip(vector3(x, y, z), 'Shots fired')   -- returns the tip id or nil
exports['ns-weazelnews']:hasAccess(source)
exports['ns-weazelnews']:getAssignment(source)                     -- the running story or nil

-- or from any server script
TriggerEvent('ns-weazelnews:server:tip', coords, title)
```

## Configuration

Everything is in `config.lua`: brand name, office and garage, van model and livery, equipment props, stories, scenes, pay, levels, article limits, dispatch filter. Story and office coordinates can be read in game with `/newscoords`.

## Credits

The paper is set in Libre Caslon Text (SIL Open Font License 1.1, `html/fonts/OFL-LibreCaslonText.txt`). The interface uses Poppins, Saira Condensed and JetBrains Mono (all SIL Open Font License 1.1, `html/fonts/OFL-*.txt`).

Docs: https://nativescripts.com/docs/
