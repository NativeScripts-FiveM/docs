# Moth Lantern

Animated addon SMG for FiveM, weapon code `WEAPON_MOTH`. Five moths live on the gun. When you fire, three of them take off and circle the barrel while the leaves open around the lantern. They land again on their own, or while you reload. The other two stretch their wings from time to time, also when you do not fire.

## Features

- No script: every movement is an animation in the weapon files, so the resource uses no script time.
- Addon weapon, no replacement: the game's own SMG stays untouched.
- Moths that lift off on the first shot, fly with a dust trail, and land again.
- Leaves that open around the lantern flame, swinging pendants, glowing inlay and gems.
- A magazine filled with glowing purple liquid.
- Works in third person, first person and with the iron sights.
- Uses the game's own SMG handling: 30 rounds, SMG ammo, SMG animations.
- Lower detail models for guns that are far away.
- Item examples for ESX, ox_inventory, QBCore and Qbox, with an inventory icon.

## Installation

1. Put `ns-mothlantern` in your `resources` folder.
2. Add `ensure ns-mothlantern` to your `server.cfg`.
3. Add the weapon to your inventory (see below).
4. Restart the server.

## Add it to your inventory

The icon is `install/WEAPON_MOTH.png`.

### ox_inventory

Add this to the `Weapons` table in `data/weapons.lua`, then copy the icon to `web/images/WEAPON_MOTH.png`.

```lua
['WEAPON_MOTH'] = {
    label = 'Moth Lantern',
    weight = 3084,
    durability = 0.8,
    ammoname = 'ammo-9'
},
```

### QBCore

Add this to `qb-core/shared/items.lua`, then copy the icon to your inventory's image folder as `weapon_moth.png`.

```lua
weapon_moth = { name = 'weapon_moth', label = 'Moth Lantern', weight = 1000, type = 'weapon', ammotype = 'AMMO_SMG', image = 'weapon_moth.png', unique = true, useable = false, description = 'Five moths sleep on it. Do not wake them.' },
```

Add this to `qb-core/shared/weapons.lua`:

```lua
[`weapon_moth`] = { name = 'weapon_moth', label = 'Moth Lantern', weapontype = 'Submachine Gun', ammotype = 'AMMO_SMG', damagereason = 'Riddled / Drilled / Finished / Submachine Gunned' },
```

### Qbox

Use the ox_inventory entry above, then add the `shared/weapons.lua` line from the QBCore section to `qbx_core/shared/weapons.lua`.

### ESX without ox_inventory

Add this to `Config.Weapons` in `es_extended`:

```lua
{
    name = 'WEAPON_MOTH',
    label = 'Moth Lantern',
    ammo = { label = _U('ammo_rounds'), hash = GetHashKey('AMMO_SMG') },
    tints = Config.DefaultWeaponTints,
    components = {
        { name = 'clip_default', label = _U('component_clip_default'), hash = GetHashKey('COMPONENT_MOTH_CLIP_01') }
    }
},
```

### No framework

```lua
GiveWeaponToPed(PlayerPedId(), `WEAPON_MOTH`, 250, false, true)
```

## Damage and recoil

Edit `meta/weapons.meta`. The default damage is `22.0` per round.

## Notes

- Restart the server, not only the resource, after you install or update it. Streamed weapons do not reload safely on a live client.
- The moths fly for about five seconds after a shot, then land. If you keep firing, they take off again.
- The resource has no script, so the game's own weapon wheel may not show a name. Add this line to any client script of your server if you need it: `AddTextEntry('WEAPON_MOTH', 'Moth Lantern')`. Inventory scripts use their own label.
- Do not run it with another resource that also adds `WEAPON_MOTH`.
- Made for GTA V Legacy.
