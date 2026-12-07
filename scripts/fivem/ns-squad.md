# ns-squad

A PvP squad system for FiveM. Players form a temporary squad, see their teammates on a
live HUD, the map and above their heads, mark targets with pings, and talk on a private
squad radio. Every decision is made by the server.

Works with **ESX, QBCore, Qbox and standalone** — the framework is detected at runtime.

---

## Features

- **Squads** — create, join, leave, kick, hand over leadership, disband. A public squad is
  listed in *Explore* and anyone can join it; an invite-only squad is not listed and takes
  an invite. *Create squad* is one click with your defaults (name = player's name, invite only,
  4 members); the leader changes name, size and privacy later in Settings.
- **Invites** — by player ID, from a nearby list, or by looking at a player (optional key).
  Invites expire, are rate-limited and can be blocked with *Do not disturb* (in Settings). The invite card
  never takes the mouse: answer with `Y` / `N`.
- **Leader reconnect** — a leader who disconnects keeps their seat for a short time and gets
  the squad back on return; otherwise the longest-serving member takes over.
- **Teammate HUD** — health, armour, vehicle, distance, dead / other-instance state and a
  talking ring per teammate. Six positions or drag anywhere, compact mode.
- **Map blips and name tags** — one blip per teammate, kept on the map even when the
  teammate is far away (the server relays positions), plus coloured name tags with health.
  Each player sets how far name tags stay visible (10–500 m, default `Config.Nametags.Distance`).
- **Friendly fire** — off by default for squad members.
- **Pings** — tap `H` to ping what the centre of the screen looks at; the type is picked
  for you: a vehicle gets a car marker and a car blip and is followed live for the whole
  squad, a player or NPC gets an enemy marker, anything else a place marker. Each player
  keeps up to five pings; a sixth replaces their oldest. Look at your own ping and tap to remove
  it; look at a teammate's ping and tap to acknowledge it.
- **Squad radio** — with pma-voice, squad members share a radio channel nobody else can
  join.
- **Squad chat** — uses the SQUAD channel of `ns-pvpchat` when it runs, a small built-in
  chat otherwise.
- **Instance aware** — teammates in another routing bucket (another match or lobby) do not
  see each other's position, pings or radio.
- **Languages** — English and Turkish included; add your own in `locales/`.

---

## Requirements

| | |
|---|---|
| OneSync | **required** (the server reads teammates' positions) |
| Framework | optional: ESX, QBCore, Qbox — or none |
| `ox_lib` | optional (notifications) |
| `pma-voice` | optional (squad radio) |
| `ns-pvpchat` | optional (squad chat channel) |
| `ns-crew` | optional (shared friendly fire protection and name tags) |

## Works with our other scripts

Both are optional and detected at runtime: there is nothing to configure.

**ns-crew** (crews, use its latest version)

- A player can be in a crew and a squad at the same time.
- Friendly fire protection covers crew mates and squad teammates together.
- A squad teammate wears the squad name tag, so a player never has two tags.

**ns-pvpchat** (chat)

- Squad members talk in the chat's own SQUAD channel (`/s`).
- The channel follows the squad: joining, leaving and disbanding update it by themselves.
- Without ns-pvpchat, the small chat in the squad menu is used. `Config.Chat.UsePvpChat = false` forces it.

---

## Installation

> **Pick the right download.** Keymaster offers this asset in two builds: GTA V (Legacy) and GTA V Enhanced. Download the one your server runs. The Enhanced build only starts on FiveM for GTAV Enhanced servers; on a normal server it fails with `does not support the current game (gta5)`.

1. Put the `ns-squad` folder in your resources.
2. In `server.cfg`, start it **after** your framework and the optional resources:

```cfg
ensure ox_lib
ensure pma-voice
ensure ns-pvpchat
ensure ns-squad
```

3. Optional — Discord profile pictures as avatars (needs a bot token):

```cfg
set ns_squad_discord_token "your-bot-token"
```

Use `set`, never `setr`: `setr` sends the value to every client. Without a token
Discord pictures stay off. See [Profile pictures](#profile-pictures) for how to get one.

4. Recommended:

```cfg
set sv_stateBagStrictMode 1
```

ns-squad never trusts a client-written state bag, but strict mode protects the other
resources on your server too.

No database is needed: squads live for the session.

---

## Configuration

Everything is in `config.lua`, with a comment on each setting. The most used ones:

| Setting | Default | |
|---|---|---|
| `Config.MemberLimit` | `{ min = 1, max = 16 }` | range the leader can set the squad size in |
| `Config.Squad.Defaults` | `{ Name = '%s', Privacy = 'private', Limit = 4 }` | one-click create settings; `%s` = creator's name. The leader changes them later in Settings |
| `Config.Squad.LeaderReconnectGrace` | `45` | seconds a disconnected leader's seat is held |
| `Config.Squad.KickBan` | `300` | seconds a kicked player cannot rejoin a public squad by themselves |
| `Config.Invites.Expire` | `30` | seconds an invite stays open |
| `Config.Invites.MaxPendingPerTarget` | `1` | open invites one player can hold; a second squad waits until the first is answered |
| `Config.FriendlyFire` | `false` | `true` lets squad members damage each other |
| `Config.BucketChange` | `'keep'` | `'keep'` or `'leave'` the squad on a routing bucket change |
| `Config.BlockedBuckets` | `{}` | buckets where squads cannot be created or joined |
| `Config.Ping.MaxPerPlayer` | `5` | pings one player keeps; the next one replaces their oldest |
| `Config.Ping.MaxLifetime` | `60` | longest ping time in seconds; players pick 3 up to this in Settings (default 10) |
| `Config.Ping.FollowVehicles` | `true` | a pinged vehicle carries its marker |
| `Config.Sounds` | GTA frontend sounds | sound per squad event (invite, join, leave, kick, leader); `false` mutes one, `Enabled = false` mutes all. Players can mute them in Settings |
| `Config.Chat.UsePvpChat` | `true` | use ns-pvpchat's SQUAD channel when available |
| `Config.Voice.ChannelRange` | `7000–7999` | radio channels reserved for squads |
| `Config.Avatar.Discord` | `true` | Discord profile pictures (needs the bot token) |
| `Config.Avatar.Steam` | `true` | Steam profile pictures (public profiles) |

Every feature can be switched off on its own. Wrong values are corrected at start with a
console warning.

---

## How it works

### Profile pictures

Players can show their Discord or Steam profile picture on the squad card, the HUD and
the Explore list. You choose which sources your server offers; each player picks one.

**Server owner**

| You want | `Config.Avatar.Discord` | `Config.Avatar.Steam` | Also needed |
|---|---|---|---|
| Discord and Steam, player chooses | `true` | `true` | bot token (below) |
| Discord only | `true` | `false` | bot token (below) |
| Steam only | `false` | `true` | nothing |
| Letters only (first letter of the name) | `false` | `false` | nothing |

To get a Discord bot token:

1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and
   create an application.
2. Open **Bot**, then **Reset Token**, and copy the token.
3. Put it in `server.cfg` with `set` (never `setr`):

   ```cfg
   set ns_squad_discord_token "your-bot-token"
   ```

The bot does not have to join your Discord server: it only reads public user profiles.
If `Discord = true` but the token is missing, ns-squad turns Discord off and says so in the
console at start.

**Player**

Settings → Personal → **Profile picture** has a Discord and a Steam button.

- Both sources on: the player clicks the one they want. The choice is saved on their PC
  and used from then on.
- One source on: that one is used. The other button stays visible but cannot be clicked.
- Both off: both buttons are greyed out and everyone shows a letter.

A player still shows a letter when:

- Discord: FiveM is not linked to Discord (the Discord app was not running when they
  joined), or the account has no picture.
- Steam: Steam was not running when they joined, or the Steam profile is private.

The Explore list shows the leader's picture, unless the squad has its own picture
(`Config.Avatar.AllowCustomUrl`).

### Ping duration

A ping disappears after a few seconds. Each player sets how long their own pings stay in
Settings → Personal → **Ping duration**: 3 seconds up to `Config.Ping.MaxLifetime`,
10 seconds by default. The server enforces the range.

### Friendly fire

With `Config.FriendlyFire = false`, squad members cannot hurt each other with weapons:

- Each player's ped sits in its own relationship group and takes no damage from its teammates' groups.
- ns-crew uses the same groups, so a player is protected from crew mates and squad teammates at the same time.
- The hit is never applied, so a teammate never looks dead on another player's screen.

To allow it for a while, for example in a duel between squad members, use
`SetFriendlyFireOverride` or `SetBlocked` (see [Integration recipes](#integration-recipes)).
In a competitive mode, prefer the server-side `SetBlocked`.

---

## Keys and commands

| Key (default) | Action |
|---|---|
| `J` | open / close the squad menu |
| `H` | ping what the centre of the screen looks at (vehicle / enemy / place, picked for you) |
| `Y` / `N` | accept / decline the invite on screen |
| *(unbound)* | invite the player you look at — set `Config.Keys.LookInvite` |

Players can rebind every key in *Settings → Key Bindings → FiveM*.

| Command | |
|---|---|
| `/squad` | open the menu |
| `/squad leave` | leave your squad |

The command name is `Config.Command`.

---

## Languages

`Config.Locale = 'en'` or `'tr'`. To add a language, copy `locales/en.lua` to
`locales/<code>.lua`, translate the strings and set `Config.Locale`. Any line you leave out
falls back to English. Keep every `%s` in the same order.

---

## Exports

All refusals return `false, 'msg.key'`. Returned tables are copies.

### Server

| Export | Returns |
|---|---|
| `GetSquad(src)` | squad view or `false` |
| `GetSquadMembers(src)` | `{ src, ... }` (empty if none) |
| `GetSquadId(src)` | id or `false` |
| `IsInSquad(src)` | bool |
| `AreTeammates(a, b)` | bool (`false` for `a == b`) |
| `CreateSquad(src, opts)` | id / `false, key` |
| `AddMember(squadId, src)` | `true` / `false, key` — skips privacy, keeps limits |
| `RemoveMember(src, reason?)` | `true` / `false, key` |
| `DisbandSquad(squadId, reason?)` | `true` / `false, key` |
| `TriggerSquadEvent(squadId, event, ...)` | recipient count / `false, key` |
| `SetBlocked(src, reason, state)` | blocks create / join / invites while any reason is set; only `state == true` blocks |

Local server events (`AddEventHandler`):
`ns-squad:created (squadId, leader)`, `ns-squad:joined (src, squadId, how)`,
`ns-squad:left (src, squadId, reason)`, `ns-squad:disbanded (squadId, reason, members)`,
`ns-squad:leaderChanged (squadId, new, old)`.

### Client

| Export | |
|---|---|
| `GetMySquad()` | squad view or `false` |
| `IsTeammate(serverId)` | bool |
| `SetHudHidden(reason, state)` | hide the teammate HUD while any reason is set |
| `SetWorldHidden(reason, state)` | hide squad blips and name tags while any reason is set |
| `SetFriendlyFireOverride(reason, state)` | let squad members hurt each other while any reason is set |
| `SetKeysBlocked(reason, state)` | silence the squad keys (menu, ping, accept / decline, look-invite) while any reason is set — for modes that use the same keys |

Reasons are independent: a thing stays hidden until every reason is lifted, and only a
literal `true` sets one.

---

## Integration recipes

Guard every call with `GetResourceState('ns-squad') == 'started'`.

**Duel / match modes**

```lua
-- server: match start
exports['ns-squad']:SetBlocked(src, 'duel', true)
-- optional: take them out of the squad
-- exports['ns-squad']:RemoveMember(src, 'duel')

-- server: match end (also on disconnect / mode stop)
exports['ns-squad']:SetBlocked(src, 'duel', false)
```

While blocked, ns-squad also releases its friendly-fire group on that player, so your mode
can use its own relationship groups. A client-side mode can say the same thing directly:

```lua
exports['ns-squad']:SetFriendlyFireOverride('duel', true)   -- start
exports['ns-squad']:SetFriendlyFireOverride('duel', false)  -- end
```

**Everyone-vs-everyone round**

```lua
exports['ns-squad']:SetFriendlyFireOverride('ffa', true)
```

**Kill feed / death screen**

```lua
-- server
local teamKill = exports['ns-squad']:AreTeammates(killer, victim)
-- client
exports['ns-squad']:SetHudHidden('killcard', true)
SetTimeout(5000, function() exports['ns-squad']:SetHudHidden('killcard', false) end)
```

**Other radio scripts** — keep `Config.Voice.ChannelRange` clear of their frequencies.
pma-voice has one radio per player: joining a squad moves a player off a job radio, and a
script that disables the radio silences the squad radio too.

---

## Security notes

- Membership, leadership, invites, pings and radio access are decided on the server from
  its own tables; state bags are written for other resources but never read for a decision.
- Invite-only squads cannot be joined by their id — only by invite. A kicked player
  cannot rejoin a public squad by themselves until the kick ban ends.
- Teammate positions, pings and radio never cross routing buckets.
- Every request is type-checked and rate-limited.
- Player-supplied names are shown as plain text in the UI and escaped in ox_lib
  notifications.

---

## Performance

- No per-frame loop without a reason: the HUD loop sleeps when there is no squad, and the
  ping drawing loop exists only while a ping is on screen.
- The server sends teammate data once a second (`Config.RelayInterval`), only to the
  squad, and only what changed.

---

## Known limitations

- The squad radio uses pma-voice's single radio channel per player.
- "Downed" states of ambulance scripts are not told apart from dead (health only).
- Name uniqueness ignores case for ASCII letters only.
- Friendly fire blocks weapon hits on players. Explosions, fire and shots at a vehicle a
  squad member is in are not blocked.
- pma-voice 7.x cannot remove a radio check. After you stop ns-squad for good, restart
  pma-voice once.

---

`utils/` is ns-utils (MIT) and stays
unencrypted.
