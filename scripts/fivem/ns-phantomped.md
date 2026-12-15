# Phantom Ped

Standalone addon ped for FiveM in two versions: `ns_phantom_m` (matte) and `ns_phantom_glow_m` (glows at night). A hooded operator with an LED mask (glowing X eyes), a blue flame-print hoodie, a plate carrier with pouches, drop-leg thigh rigs, tactical gloves and sneakers. Built on the multiplayer male skeleton, so every vanilla animation, walk style and weapon pose works.

## Features

- Addon ped, no replacement: the original game peds stay untouched.
- Custom 3D models for every outfit part, rigged to the freemode skeleton.
- Two models: `ns_phantom_m` is matte, `ns_phantom_glow_m` adds a night glow on the LED mask, flame prints, vest marks and soles.
- Multiplayer male movement, facial and gesture sets.
- No framework, no dependencies, no scripts: drop in and ensure.

## Installation

1. Put `ns-phantomped` in your `resources` folder.
2. Add `ensure ns-phantomped` to your `server.cfg`.
3. Restart the server.

## Usage

Use the model name `ns_phantom_m` or `ns_phantom_glow_m` anywhere a ped model is accepted: your ped menu, admin menu, `/ped` command, clothing/ped shop or job script.

```lua
local model = `ns_phantom_m`
RequestModel(model)
while not HasModelLoaded(model) do Wait(0) end
SetPlayerModel(PlayerId(), model)
SetPedDefaultComponentVariation(PlayerPedId())
SetModelAsNoLongerNeeded(model)
```

## Notes

- Each ped is a fixed outfit: clothing menus cannot change its parts. Switch between matte and glow by changing the model.
- Restart the server, not only the resource, after you install or update it. Streamed models do not reload on a live client.

## Credits

Adapted from these Sketchfab models, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). They were refitted, reduced, retextured and rigged for GTA V.

- "HOODIE" by Obridje
- "Military Armor 3D Model" by txyrm70
- "Male Cargo pants" by kurmanin
- "Military gloves - Tan - Metahuman - Gameready" by amadions
- "Cyberpunk Sneaker" by KamillaKraus
- "Tactical Pouch, #PBR#" and "Tactical Gear Pouch" by yronthal
