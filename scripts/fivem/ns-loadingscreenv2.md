# ns-loadingscreenv2

A FiveM loading screen that is a wingsuit jump. The loading progress is the altitude: the player starts at
39,000 m, falls through the clouds and lands in the city under a parachute when the server is ready.

- Real-time 3D scene (plain WebGL2, no libraries, no image files)
- The city lights spell your server name
- Playable: steer with the mouse or WASD and fly through the rings
- Wind and music are generated and follow the jump, or use your own music file
- Turkish and English
- Standalone. Works with ESX, QBCore, Qbox or no framework

## Install

1. Copy `ns-loadingscreenv2` to your resources.
2. Stop your current loading screen. Only one can be active.
3. Add to `server.cfg`:

```
ensure ns-loadingscreenv2
setr sv_showBusySpinnerOnLoadingScreen false
```

## Settings

- `html/config.js`: server name, city text, look, accent colour, language, sound, tips, quality
- `config.lua`: who closes the screen and how long the fade takes

## Looks

Players pick their own look with the round buttons at the top right of the loading screen, or with the keys 1 to 6.
The choice is saved on their computer. Set `playerCanChoose: false` in `html/config.js` to switch this off.

`theme` in the same file is the look of players who have not picked one. `'random'` shows another look at every load.
Colours are in `html/js/themes.js`.

| Key | `theme` | Look |
|---|---|---|
| 1 | `sunset` | orange sunset, yellow accent |
| 2 | `aurora` | polar night with northern lights, violet accent |
| 3 | `neon` | purple 80s sky, big striped sun, cyan accent |
| 4 | `bloodmoon` | red sky, big red moon, pale gold accent |
| 5 | `dawn` | bright pastel morning, coral accent |
| 6 | `noir` | black and white, only the yellow accent has colour |

## Models

Players also pick what falls: with the icons at the top right, or with Q and E. `model` in `html/config.js` is the one for
players who have not picked. `'random'` shows another one at every load. The shapes are in `html/js/models.js`.

| `model` | Shape | Landing |
|---|---|---|
| `wingsuit` | person in a wingsuit | parachute |
| `dragon` | dragon that beats its wings | on its wings |
| `eagle` | eagle with single feathers | on its wings |
| `ship` | star fighter with two engines | on its engines |
| `ufo` | saucer with running lights | with a light beam |
| `paper` | plane folded from school paper | glides in |

## Closing

With `Config.AutoClose = true` the resource fades out when the game's own loading screen is gone.
Frameworks and character selection scripts often call `ShutdownLoadingScreenNui()` themselves. Then the
screen closes at that moment, without the fade. To control it yourself, set `AutoClose = false` and call:

```lua
exports['ns-loadingscreenv2']:Close()
```

## Test in the game

`/loadingtest` plays the loading screen while you are in the game. `/loadingtest neon dragon 20`
starts with that look and that model and makes the jump 20 seconds long. All three are optional, in any order.

- Space: go to the landing. The screen closes by itself after it. Press Space again to close it at once.
- 1 to 6: change the look while you fly
- Q and E: change the model
- ESC: close

Only players with the ACE permission `command.loadingtest` can use it (`group.admin` has it on most servers).
Change or remove the command with `Config.TestCommand`. Space does not skip a real loading screen.

## Preview in a browser

Serve the `html` folder on localhost and open it. The page then plays a simulated load.

| Address | Shows |
|---|---|
| `/?len=40` | a 40 second load |
| `/?f=0.5` | the moment at 50 % |
| `/?f=0.97&l=5` | 5 seconds into the landing |
| `&theme=neon` or keys 1 to 6 | another look |
| `&model=dragon` or Q and E | another model |
| `&lang=en`, `&q=low`, `&mute` | language, quality, no sound |

## Third party

Sora font, SIL Open Font License 1.1, https://github.com/sora-xor/sora-font
