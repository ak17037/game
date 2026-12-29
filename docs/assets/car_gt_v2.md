# car_gt_v2

A closed GT racer. It took over the NIGHTFALL V12 slot, for the player and all rivals, on
29 December 2026. The slot keeps its name, id, physics, colours and records.

![Front](car_gt_v2/front34.jpg)

## Files

| What | Where |
| --- | --- |
| Game model | `assets/models/car_gt_v2.glb` (7.8 MB, Draco, KTX2 with mip levels) |
| Editable source (not in git) | `assets-src/vehicles/car_gt_v2/car_gt_v2.blend`, `textures/`, `previews/` |
| Scripts | `tools/blender/car_gt_v2/` |
| Loader | `src/render/gtCar.js`; rivals: `src/render/fleet.js`; livery and dirt in the paint: `src/render/carPaint.js` |
| Stand-in if the model fails to load | the old Nightfall, `assets/vehicles/horizon_supercar*.glb` with `assets/cars/nightfall_cockpit.glb` |

## Budget

| | Budget | Real |
| --- | --- | --- |
| LOD0 with cockpit and driver | 120,000 | 106,530 |
| LOD1 | 40,000 | 29,404 |
| LOD2 | 8,000 | 7,769 |
| Collision (7 convex shapes) | simple | 496 |
| Materials | 6 | 6 |
| Largest texture | 2K | 2048 x 2048 |
| Meshes drawn, LOD0 / 1 / 2 | | 29 / 16 / 11 (Nightfall: 71 / 39 / 15) |
| Texture memory | | 26 MB |

Nightfall for comparison: 131,511 triangles and 29 materials, plus a separate cockpit of 41,618.

## Dimensions

Wheelbase 2.70 m, track 1.70 m front and 1.66 m rear, tyre diameter 0.69 m, tyre width 0.30 m
front and 0.325 m rear: the physics values of the Nightfall slot, or tyre sizes that fit them.
Overall 4.88 m long with wing, 2.05 m wide (2.21 m with mirrors), 1.17 m to the roof and 1.24 m to
the tips of the aerials.

## What the game reads

- Levels: `car_gt_v2_LOD0`, `_LOD1`, `_LOD2`; collision: `car_gt_v2_COL` with `*_COL` meshes.
- Pivots: `wheel_FL/FR/RL/RR` (hub centres) with `spin_*` below them, `steering_column` (turns about
  its local z axis), `door_L/R` (front hinge), `WingFlap` (hinge line), `Wiper`.
- Points: `exhaust_L/R`, `cam_cockpit`, `cam_chase`, `cam_bonnet`, `light_head_L/R`, `light_tail_L/R`,
  `mirror_L/R`, `shoulder_L/R`, `wrist`.
- `Display_Dash` is the mesh for the live display, `Mirror_C` the inside mirror.
- `GT_Lights` has eight cells side by side: head, daylight, tail, brake, indicator left, indicator
  right, rain light, spare.
- All scales are 1. There is no negative scale: right-hand wheels are meshes of their own.
- `GT_Paint` multiplies the body colour with a map of livery, dirt and stone chips.

## Frame rate

Suncoast, golden hour, all eight cars the same model, the same computer driver at the wheel, 9
seconds per view, headless Chrome, other programs open. Frames actually drawn; the graphics card's
time per frame in brackets.

| Setup | View | Old Nightfall | car_gt_v2 |
| --- | --- | --- | --- |
| Intel UHD, Medium, 1280x720 | chase | 60.1 (13.9 ms) | 59.9 (14.8 ms) |
| | cockpit | 60.0 (14.5 ms) | 59.7 (15.6 ms) |
| RTX 3050, High, 1920x1080 | chase | 117.8 (5.5 ms) | 118.7 (5.3 ms) |
| | cockpit | 119.0 (6.0 ms) | 117.5 (6.0 ms) |
| RTX 3050, Ultra, 1920x1080 | chase | 114.6 (6.6 ms) | 116.6 (6.4 ms) |
| | cockpit | 118.6 (6.9 ms) | 117.2 (8.4 ms) |

Short runs on the first part of the lap, not whole laps. On an integrated chip the car's trim is
drawn without its fine relief; with it the cockpit fell to about 58.5.

## Known issues

1. On Intel at Medium a frame takes about 1 ms longer than before, which leaves little reserve.
2. The file is 7.8 MB; the old car and its cockpit were 3 MB together.
3. Livery and sponsor names are painted into the map, so they cannot be switched off, all rivals
   carry the same ones, and dirt can only darken the paint.
4. The accent colour chosen in the garage shows only on the start number.
5. Carbon in direct low sun looks pale, and its weave is larger than on a real car.
6. The cabin roof is close to black in the game.
7. Doors have correct hinges but nothing opens them yet. The wiper does not move.
8. The driver is simple: a closed helmet, no face. Stage E covers people.
9. The collision shapes are not used: the game collides with its own boxes.
10. The texture script needs the Windows font Bahnschrift.

## Build it again

```
python tools/blender/car_gt_v2/gt_textures.py
blender -b --factory-startup -P tools/blender/car_gt_v2/gt_build.py -- all
node tools/blender/car_gt_v2/gt_ktx2.mjs assets-src/vehicles/car_gt_v2/export/car_gt_v2_raw.glb assets/models/car_gt_v2.glb <Godot 4.7 console program>
```

The surface tools (cage, panel cutting, shading transfer) are imported from `tools/supercar`, so that
folder has to stay.
