# ox_target-rework

[ox_target](https://github.com/overextended/ox_target) v1.18.1 with a redesigned menu by Native Scripts. Exports, options, events and convars are those of ox_target, so scripts that work with it keep working.

## What is changed

This is a UI rework, with one small change in a client file:

| File | Change |
|---|---|
| `web/` | New menu |
| `client/utils.lua` | One line: the dot on the zone you look at is red instead of blue |
| `fxmanifest.lua` | Description, and the repository link is removed |

All other Lua files are unchanged. They are from the ox_target main branch (`986d4d6`), which has two fixes and a Japanese locale that are newer than the 1.18.1 release.

## The menu

- The eye is a ring with a dot. The dot turns red when there is something to use.
- Options sit on an arc next to the eye: a round icon and a label. The option under the cursor turns red.
- An option that opens a submenu has an arrow.
- Long lists shrink to stay on the screen. Works from 800x600 to 4K and ultrawide.
- An option without an icon, or with one that Font Awesome Free does not have, shows a hand.
- Icons and fonts are in the resource. Nothing is loaded from the internet.

## Compatibility

Needs ox_lib 3.30.0 or newer. Works without a framework. Job, gang and item checks on options (`groups`, `items`) work with Qbox, ESX, ox_core and ND, the same as in ox_target. ox_target has no such checks for QBCore, so this rework has none either.

## Installation

1. Remove the old `ox_target` folder from your server.
2. Put this resource in its place as a folder named **`ox_target`**. Other scripts call its exports by that name.
3. `ensure ox_lib` (3.30.0 or newer), your framework, then `ensure ox_target`.

Settings and exports are in the [ox_target documentation](https://overextended.dev/ox_target).

### Colours

- Menu: change `--accent` at the top of `web/style.css`.
- Dot on a zone you look at: change `hover` in `client/utils.lua` (red, green, blue, opacity).

### Updating

When ox_target has a new version, replace every file except the `web` folder. Then set the `hover` colour in `client/utils.lua` again.

## License

MIT, see `LICENSE`. Font Awesome Free: `web/fontawesome/LICENSE.txt`. Rajdhani (SIL OFL 1.1): `web/fonts/OFL.txt`.
