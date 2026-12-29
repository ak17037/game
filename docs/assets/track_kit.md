# track_kit

Pit building, grandstands, pit-wall stands, start gantry, marshal posts, kerbs, drains, tyre marks
and pit-lane paint of all four circuits. In the game's source since 29 December 2026 (Stage B).

![Pit building](track_kit/pit.jpg)

## Files

| What | Where |
| --- | --- |
| Game model with all textures | `assets/models/track_kit.glb` (4.1 MB, Draco, KTX2 with mip levels) |
| Editable source (not in git) | `assets-src/track/track_kit/track_kit.blend`, `textures/`, `previews/`; scans in `assets-src/scans/` |
| Scripts | `tools/blender/track_kit/` |
| In the game | `src/render/trackKit.js`; placed by `src/render/world.js`; drawn by `src/render/batcher.js` |
| Without the file | `world.js` builds the simple boxes it had before |

## Numbers

| Module | Triangles near | Far | Size x, y, z (m) |
| --- | --- | --- | --- |
| Pit building, two garages (`pit_a`, `pit_b`) | 5,574 | 70 | 18.5 x 16.2 x 18.5 |
| Grandstand section | 4,496 | 46 | 15.6 x 14.3 x 17.5 |
| Side walls `pit_end`, `stand_end` | 344, 220 | same | |
| Pit-wall stand | 556 | left out from 260 m | 2.2 x 3.9 x 4.7 |
| Gantry post, 1 m of beam | 1,448, 172 | same | 8 m high |
| Marshal post | 304 | left out from 260 m | 2.6 x 4.3 x 2.4 |

The budget for a building block is 5,000 to 20,000 triangles. Far versions start at 30 m on Low, 40
on Medium, 90 on High and 120 on Ultra. One textured material and one 2K sheet serve all modules; the
lit parts and the window panes have one each. Kerbs, drains, painted numbers and tyre marks use four
more. 14 MB on the graphics card.

Storeys: garages 4.9 m, first floor 4.1 m, second floor 3.1 m. Garage doors 7.95 m wide, 3.6 m clear.

## What changed on the circuit

- Garages are rooms with equipment. The guard rail or wall that ran across their doors is gone.
- Kerbs are ribbed, painted concrete with chips, rubber and joints; the shape is still the one the
  tyres feel. Behind them runs a grated drain, and single gullies stand where there is no kerb.
- Tyre marks: launches on the grid, lock-ups before corners, smears through them, scrub in the boxes.
- Pit lane: fast-lane lines, twelve marked and numbered boxes, team numbers over the garages.
- Guard rails have the W shape of a real crash barrier.
- The asphalt itself, its puddles and the white lines are as before.

## Frame rate

Suncoast from the grid, golden hour, eight cars, 8 seconds per view, headless Chrome, other programs
open. Frames actually drawn, chase / cockpit.

| Setup | Before | After |
| --- | --- | --- |
| Intel UHD, Medium, 1280x720, run 1 | 60.0 / 60.1 | 59.7 / 59.6 |
| run 2 | 59.7 / 59.9 | 59.7 / 59.8 |
| RTX 3050, High, 1920x1080, frame pacer off, 24 s | 114.1 and 105.8 | 113.0 and 104.2 |

With the frame pacer on, High and Ultra lock to 60 or to 120, before and after alike. The after runs
landed on 60 more often. Without the pacer the two are 1 to 2 % apart and have as many slow frames.
On an integrated chip the kit is drawn without fine relief and without window panes.

## Known issues

1. (Solved: the crowd was still flat, see trees_crowd.md.)
2. The people behind the first-floor windows are a painted picture.
3. Cars can drive through the pit-wall stands: the physics does not know them.
4. The modules have no collision meshes. The game collides with its own barrier lines.
5. All buildings carry the same name, HORIZON RACEWAY, on every circuit.
6. Modules stand level, so on a slope a small step can show between two of them.
7. Tyre walls in front of gravel traps are still plain cylinders.
8. Free Roam does not use the kit.

## Build it again

```
python tools/blender/track_kit/tk_textures.py
blender -b --factory-startup -P tools/blender/track_kit/tk_build.py -- all
node tools/blender/car_gt_v2/gt_ktx2.mjs assets-src/track/track_kit/export/track_kit_raw.glb assets/models/track_kit.glb <Godot 4.7 console program>
```
