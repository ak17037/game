# City kit

38 buildings (four of them also in a mountain version) and 16 pieces of street furniture that share
one trim sheet and one material. In the game's source since 29 December 2026 (Stage C), on all four
circuits and in Free Roam.

![Flats](city_kit/after-flats.jpg)
![Trim sheet](city_kit/trim-sheet.jpg)

## Files

| What | Where |
| --- | --- |
| Game model with all textures | `assets/city/trim_kit.glb` (4.8 MB, Draco, KTX2; 16 MB of graphics memory) |
| Editable source (not in git) | `assets-src/city/`: `city_kit.blend`, trim sheet as PNG, `previews/`; scans in `assets-src/scans/` |
| Scripts | `tools/blender/city_kit/` |
| In the game | `src/render/scenery/trimKit.js`; hooked up in `index.js`, `impostors.js`, `materials.js` and `src/render/roam/scenery.js` |
| Without the file | the simple models of `buildings.js` and `street.js`, with a warning in the console |

A model replaces the simple one of the same name and has the same size, so streets, plots,
collisions and the plan of every seed stay as they were.

## Second version of the houses (29 December 2026)

The first one lost against the old street when seen from the track: narrow windows, slits in the side
walls, no shutters below the top floor, clean walls, black eaves. Now windows are a quarter to a third
wider and have bars, all houses with shutters have them on every floor and side, also from afar, the
rooms behind the panes show up to 95 m away, rain has marked the walls, and eaves and gutters are light.
Compare `city_kit/before-street.jpg`, `after-street.jpg` (first version) and `after-street-2.jpg`.

## The trim sheet

2048 x 2048: windows, doors, shopfronts, shutters, three glass facades, metal, paint, wood, small
parts, 32 shop signs and a swatch of every wall. Colour, slopes, and occlusion / roughness / metal.
Walls near the camera take the scans that the game loads anyway (`assets/surfaces/wall_*.ktx2`),
laid on in metres. All names are invented.

## Numbers

| Model | Triangles near | Far |
| --- | --- | --- |
| Houses, terraces, chalets, lodges (12) | 1,681 to 2,768 | 86 to 262 |
| Villas (3) | 1,252 to 1,402 | 94 to 104 |
| Shops, restaurants (6) | 649 to 2,949 | 38 to 178 |
| Flats (3, two with a mountain version) | 4,252 to 10,516 | 336 to 764 |
| Offices, stores, towers (7) | 1,254 to 2,552 | 56 to 172 |
| Sheds, factory, petrol stations, barns (7) | 516 to 2,244 | 48 to 310 |
| Street furniture (16) | 66 to 934 | 10 to 128 |

The budget for a building is 5,000 to 20,000 triangles; most of these stay under it, because the
sheet and the scans carry the detail. The far model is 4 to 14 % of the near one, not 30 %. Beyond it
the game shows its shared blocks and pictures, as before. On Low, Medium and integrated chips the
near model ends at 60 % and the far one at 85 % of the usual distance.

## Frame rate

Measured with the first version of the houses. For the second one see street_cars.md, whose runs
contain both.

Golden hour, eight cars, chase view, the game drives itself, 9 s per run, frame pacer and automatic
resolution off. Headless Chrome, other programs open; runs of before and after alternate.

| Setup | Before | After |
| --- | --- | --- |
| Intel UHD, Medium, 1280x720, Seedline (city) | 54.0, 54.5 | 55.2, 55.4 |
| Intel UHD, Medium, 1280x720, Suncoast | 57.3, 55.4 | 58.5, 57.1 |
| RTX 3050, High, 1920x1080, Seedline | 111.4, 113.0 | 110.0, 108.8 |
| RTX 3050, Ultra, 1920x1080, Seedline | 93.5, 94.5 | 93.3, 91.9 |
| RTX 3050, High, 1600x900, Free Roam, 7 s | 111.6, 113.3 | 109.1, 109.9 |

The High row was measured before the last change, which touches only weak chips.

## Checks

- Four circuits and Free Roam; noon, morning, golden hour, night, rain; Low, Medium, High, Ultra; garage.
- `node tools/world/check.mjs --seed 17037 42` and `node tools/city/check.mjs`: no faults.
- Built again from the scripts: sheet and raw model are the same, byte for byte.

## Known issues

1. Free Roam still mixes in the photographed buildings of the older kit (by John C., CC BY 3.0).
   Beside the new ones they look blurred.
2. Free Roam's own homes and society towers, the crane, chapel, lighthouse, water tower, billboards,
   road signs, fences, walls and flags are still the simple models.
3. Shops all show the same two window displays. A warehouse can get a shop's name.
4. Glass of balconies is not see-through; the panes of the bus shelter are left out but for their stripes.
5. Buildings have no collision meshes. The circuits use their barrier lines, Free Roam its own boxes.
6. The change from the near to the far model shows on flats: air conditioners and sills go.

## Build it again

```
python tools/blender/city_kit/ck_textures.py
blender -b --factory-startup -P tools/blender/city_kit/ck_build.py -- all
node tools/blender/car_gt_v2/gt_ktx2.mjs assets-src/city/export/city_raw.glb assets/city/trim_kit.glb <Godot 4.7 console program>
```

`ck_textures.py` takes the hedge from `assets-src/trees/foliage.png` (see trees_crowd.md).
