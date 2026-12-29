# Grass, flowers, ferns and the skyline

Ground plants from scans, and a horizon with a city, towns, wind turbines and better hills. In the
game's source since 29 December 2026 (Stage F).

| Before | After |
| --- | --- |
| ![](plants_skyline/before-coast.jpg) | ![](plants_skyline/after-coast.jpg) |
| ![](plants_skyline/before-verge.jpg) | ![](plants_skyline/after-verge.jpg) |
| ![](plants_skyline/before-mountains.jpg) | ![](plants_skyline/after-mountains.jpg) |

![City by the bay](plants_skyline/after-coast-city.jpg)
![Harbour at night](plants_skyline/after-night-city.jpg)
![Free Roam](plants_skyline/after-roam.jpg)
![Ferns](plants_skyline/after-ferns.jpg)
![Reeds](plants_skyline/after-reeds.jpg)
![Meadow at golden hour](plants_skyline/after-meadow.jpg)
![Medium](plants_skyline/after-medium.jpg)

## Files

| What | Where |
| --- | --- |
| Plant sheet | `assets/trees/plants.webp` (474 KB, 1536 x 512) |
| Skyline shapes | `assets/city/skyline.glb` (45 KB, Draco, no textures) |
| Sources (not in git) | `assets-src/plants/` (CC0 scans from Poly Haven), `assets-src/city/skyline.blend` |
| Scripts | `tools/blender/plants/pl_photo.py`, then `pl_sheet.py`; `tools/blender/skyline/sk_build.py` |
| In the game | `src/render/scenery/vegetation.js` (shapes of the plants), `expand.js` (where they grow), `skyline.js` (city, hills), `distant.js` |
| Without the files | the drawn grass and flowers; hills without a city |

![Sheet](plants_skyline/sheet.jpg)
![Shapes](plants_skyline/shapes.jpg)

## How it works

- A plant patch is 5 to 13 small cut-outs that stand criss-cross in a circle and follow the slope.
  Beyond a few metres about half as many do. Ferns are eleven bent fronds.
- On circuits flowers grow in drifts, ferns under the trees, and the verges beside the track look
  mown. Free Roam keeps its own rule for where plants stand and uses three of the patches.
- Everything on the horizon is joined into at most eight meshes, so at most eight draw calls.
  Storeys, windows and lights are drawn by the shader. The place of the city depends on the seed.
- Integrated chips get fewer patches at Medium and hills with less fine drawing. Low has no grass,
  as before.

## Numbers

Skyline shapes: 18 to 474 triangles. All that stands on the horizon at High: about 14,000 in
Harbour, 7,500 on Suncoast (measured before its small towns were regrouped), 1,900 on Ironwood
(whole circle, not only what is in view).

Frames per second on mains power, without frame limit, measured in the order old, new, new, old:

| Where | Old | New |
| --- | --- | --- |
| Ironwood, Medium 1280x720, Intel UHD | 58.1, 58.4 | 58.5, 58.4 |
| Suncoast, Medium 1280x720, Intel UHD | 58.9, 59.8 | 57.7, 57.9 |
| Suncoast again, longer runs, order turned round | 58.1, 58.0 | 57.6, 57.4 |
| Harbour, Medium 1280x720, Intel UHD | 56.7, 57.4 | 56.5, 56.3 |
| Free Roam, Medium 1280x720, Intel UHD | 63.7, 63.4 | 67.4, 62.1 |
| Ironwood, High 1920x1080, RTX 3050 | 108.9, 107.6 | 110.0, 109.7 |
| Free Roam, High 1920x1080, RTX 3050 | 111.3, 108.3 | 112.1, 112.1 |

Suncoast and Harbour lose 1 to 3 % at Medium; the other places lose nothing. The first version was
slower (about a fifth, seen on battery), so integrated chips now get fewer plants and simpler hills.
Runs made while the laptop was on battery or still busy after a restart are left out.

## Free Roam, refined afterwards

- The houses of the first Blender kit are gone: their walls were small photographs that blurred
  beside the street. The circuits' buildings stand there now.
- Pictures of far towers floated above the hills; the skyline replaces them.
- Lawns in town are mown; outside there are meadows, drifts of flowers, ferns under trees, and reeds
  round the park's lake. Bare earth is brown, no longer orange.

| Before | After |
| --- | --- |
| ![](plants_skyline/before-roam-street.jpg) | ![](plants_skyline/after-roam-street.jpg) |
| ![](plants_skyline/before-roam-hills.jpg) | ![](plants_skyline/after-roam-hills.jpg) |

| Where, old and new | Old | New |
| --- | --- | --- |
| Free Roam, Medium 1280x720, Intel UHD | 67.1, 61.7 | 68.1, 60.6 |
| Free Roam, High 1920x1080, RTX 3050 | 108.6, 107.6 | 110.4, 108.0 |
| Suncoast, Medium 1280x720, Intel UHD | 53.7, 56.4 | 54.1, 58.6 |
| Harbour, High 1920x1080, RTX 3050 | 58.5, 88.5 (disturbed) | 102.5, 101.8 |

## Known issues

- The three circuits stay 1 to 4 frames short of 60 at Medium on the Intel chip, as before this stage.
- Close to the ground some tufts look darker or lighter than the turf under them.
- White flowers stand in dense drifts on some verges.
- At night glass towers on the horizon show groups of windows as larger blocks.
