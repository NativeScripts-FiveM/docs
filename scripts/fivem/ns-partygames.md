# ns-partygames

New Year party games for FiveM. Works with **ESX, QBCore and Qbox**.

Players sit down at a real table in the world. The board, the pawns and the dice are on the table, and everyone nearby
can watch. There is no separate menu screen.

## Games

| Game | Players | What you do |
|---|---|---|
| **Ludo** | 2–4 | Roll the dice and bring your four pawns home. Land on a rival pawn to send it back. |
| **Bingo** | 2–6 | Numbers are drawn from the sack. Prizes for the first line, two lines and the full card. |
| **New Year Market** | 2–4 | Buy streets, build houses and hotels, collect rent. 28 squares, city sets of 8 countries. |
| **Snowball** | 2–6 | Card game: match the color or the number. The first player without cards wins. |
| **Okey** | 2–4 | The classic tile game: sort your rack into sets and runs, then finish. |
| **Scratch cards** | 1 | Buy a ticket at a booth and scratch it with the mouse. Three matching symbols win. |

Ticket prices: Snowflake $100, Pine Tree $500, Christmas Star $2,000. The server decides the result when the ticket is
bought; scratching only shows it. The odds are in `config/scratch.lua`.

## Features

- **Played in the world.** Custom board, pawns, dice, houses, hotels, Bingo sack and scratch card booth. Tables and chairs
  are GTA props; you can change them in `Config.Models`.
- **Board camera.** When a game starts, the camera moves above the board. You play by clicking on the board.
- **Table cards.** A card above every table shows the game, status, players, entry fee and whose turn it is.
- **Name tags.** Every player has a color. Pawns have a ring and a name tag in the owner's color.
- **Real money, if you want.** Every game has an entry fee (default 0 = free). The pot is paid to the winners; you can keep
  a house cut. Winnings of players who are offline are saved and paid at their next login.
- **Three ways to place tables.** In the config, with the admin panel or commands, or with an inventory item (game box).
  Placed tables survive a restart.
- **Admin panel.** List, add, move, rotate, hide and remove tables and booths in game.
- **8 languages, per player.** English, Turkish, German, French, Spanish, Portuguese, Polish, Russian.
- **4 looks.** Change the theme with `Config.HudTheme`.
- **Server-side logic.** Dice, cards, draws, prizes and money are handled by the server.

## Requirements

- ESX, QBCore or Qbox. The script finds the framework by itself.
- OneSync.
- Optional: `ox_lib` (notifications), `ox_inventory` (game box items).
- No database is needed. Data is saved in the `data/` folder.

## Installation

1. Copy `ns-partygames` to your `resources` folder. Keep the `data/` folder inside it.
2. Add this line to `server.cfg`, after your framework:
   ```cfg
   ensure ns-partygames
   ```
3. Give your admins the admin right:
   - **ESX:** the player's group must be `admin` or `superadmin`.
   - **QBCore / Qbox:** the player needs the `admin` ACE:
     ```cfg
     add_ace group.admin admin allow
     add_principal identifier.license:XXXXXXXX group.admin
     ```
4. Restart the server.
5. In game, type `/pgadmin` and add your first table.

### Game box items (optional)

A player who uses a game box gets a table in front of them. The owner packs it up with **H** and gets the box back.
Example for `ox_inventory/data/items.lua`:

```lua
['pg_box_ludo']    = { label = 'Ludo Box',            weight = 800, stack = false, close = true },
['pg_box_tombala'] = { label = 'Bingo Box',           weight = 800, stack = false, close = true },
['pg_box_estate']  = { label = 'New Year Market Box', weight = 800, stack = false, close = true },
['pg_box_kartopu'] = { label = 'Snowball Box',        weight = 500, stack = false, close = true },
['pg_box_okey']    = { label = 'Okey Box',            weight = 900, stack = false, close = true },
```

## Commands

You can rename the commands in `Config.Commands`, `Config.PlayerLanguage.command` and `config/scratch.lua`.

| Command | Who | What it does |
|---|---|---|
| `/pgadmin` | admin | Opens the panel for all tables and booths |
| `/pgtable <game>` | admin | Places a permanent table. Games: `ludo`, `tombala`, `estate`, `kartopu`, `okey` |
| `/pgtableremove` | admin | Removes the closest table |
| `/pgbooth` | admin | Places a scratch card booth |
| `/pgboothremove` | admin | Removes the closest booth |
| `/pgticket` | everyone | Opens your unscratched ticket again |
| `/pglang [code]` | everyone | Changes your language: `en`, `tr`, `de`, `fr`, `es`, `pt`, `pl`, `ru` |

Game ids: `tombala` = Bingo, `estate` = New Year Market, `kartopu` = Snowball.

Tables and booths from the config files are not deleted by the commands; they are hidden. Bring them back in `/pgadmin`.

## Keys

**At a table**

| Key | What it does |
|---|---|
| E | Sit down, start the game, ready |
| X | Stand up. During a game, press twice to leave. |
| G | Open / close the board camera |
| Left click | Select on the board |
| Backspace / ESC / right click | Close the board camera |
| H | Pack up your own portable table |
| R | New Year Market lobby, host only: change the city set |

**At a scratch card booth**

| Key | What it does |
|---|---|
| ← / → | Choose a ticket |
| E | Buy the ticket |
| Left click (hold) | Scratch |
| Space | Scratch everything |
| ESC | Close the card |

**Placing a table or booth (admin)**

| Key | What it does |
|---|---|
| Q / E, mouse wheel | Rotate |
| Arrow keys | Move |
| Enter / left click | Place |
| Backspace / ESC / right click | Cancel |

## Configuration

`config.lua` has the general settings. Every game has its own file in `config/`. All settings are explained in the files.

| Setting | Default | Description |
|---|---|---|
| `Config.Locale` | `'en'` | Default language |
| `Config.PlayerLanguage` | on | Players can choose their own language |
| `Config.HudTheme` | `'toy'` | `toy`, `classic`, `night` or `festive` |
| `Config.NotifyStyle` | `'hud'` | `hud` = own notifications, `framework` = those of your framework |
| `Config.MoneyType` | `'cash'` | `cash`, `bank` or `auto` |
| `Config.HouseCut` | `5` | Percent taken from every pot |
| `Config.Currency`, `CurrencyBefore`, `ThousandsSeparator` | `$12,500` | How amounts are written |
| `Config.Tables` | empty | Fixed tables |
| `Config.BoxItems` | 5 items | Inventory items that place a table |
| `Config.MaxPortablePerPlayer` | `1` | Portable tables per player |
| `Config.Keys` | | Keys at the table |
| `Config.Models` | | Props |

In every game file:

| Setting | Description |
|---|---|
| `enabled` | Turn the game on / off |
| `minPlayers`, `maxPlayers` | Player limits |
| `entryFee` | Entry fee, 0 = free |
| `turnSeconds` | Time per turn; then the server plays for the player |

Fixed table example:

```lua
Config.Tables = {
    { game = 'ludo', coords = vec4(195.20, -935.10, 30.69, 144.0) },
}
```

### Texts

All texts are in `locales/`. `locales/<language>.lua` has the general texts, `locales/<game>.lua` has the texts of a game in
all languages. To rename a game, change `game_<id>`.

## Updating

Keep your `data/` folder and your config files. Replace everything else.

## Questions

**I see no tables.** There are no tables after the installation. Add them with `/pgadmin` or in `Config.Tables`.

**The admin command says I am not allowed.** Check the admin right (Installation, step 3).

**A player did not get the winnings.** If the player was offline, the winnings are paid at the next login.

**The board looks blurry.** Keep `Config.SurfaceSize = 'auto'`. A bigger texture looks worse.

**My server is Turkish.** GTA itself has no Turkish, so the language cannot be detected. Set `Config.Locale = 'tr'` and keep
`Config.PlayerLanguage.auto = false`.

## Support

Discord: https://discord.gg/UyyngemnF8

## License

Native Scripts. All rights reserved. Third-party parts: see `THIRD_PARTY_NOTICES.md`.
