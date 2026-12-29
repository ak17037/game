# Street cars

Eight designs, two for each size of car the game knows: saloon, estate, two hatchbacks, two
crossovers, panel van and minibus. They drive in Free Roam and stand parked there and beside all
circuits. In the game's source since 29 December 2026 (Stage D).

![Designs](street_cars/front_a.jpg)
![Designs](street_cars/front_b.jpg)
![Driving](street_cars/after-driving.jpg)

## Files

| What | Where |
| --- | --- |
| Models | `assets/life/cars_v2.glb` (0.34 MB, Draco, no textures) |
| Editable source (not in git) | `assets-src/traffic/traffic.blend` |
| Script | `tools/blender/traffic/tf_build.py`, grown out of `tools/life/cars.py` |
| In the game | `src/render/trafficSkin.js`; used by `src/render/life/cars.js` (driving) and `src/render/scenery/index.js` (parked) |
| Without the file | the first cars: `assets/life/cars.glb` and `src/render/scenery/cars.js` |

Outer sizes are those of `MODELS` in `src/core/roam/life/traffic.js`, so traffic, collisions and the
town plan stay as they were. No textures: colour and part are written into the vertices.

## Numbers

| Design | Triangles near | Middle | Far |
| --- | --- | --- | --- |
| Saloon a (three-box) / b (estate) | 7,372 / 7,072 | 1,384 / 1,368 | 232 |
| Hatch a / b | 6,848 / 6,908 | 1,344 / 1,344 | 232 |
| Crossover a / b | 7,424 / 7,048 | 1,400 / 1,384 | 232 |
| Van a (panel van) / b (minibus) | 6,624 / 6,780 | 1,336 / 1,384 | 232 |

The first cars had 5,700 to 5,900 near, the parked ones 1,150 to 1,270. Parked cars take the near
model up to about 30 m on High and Ultra. On Low, Medium and integrated chips they start with the
middle one.

Seats, headrests, dashboard, steering wheel and the light of the far windows are no geometry: the
shader follows the line of sight behind the glass.

## A fault found on the way

The game times the graphics card once and remembers the result. A dedicated card that was asleep at
that moment (laptop on battery) counted as weak from then on, and High lost the close-up trees,
houses, stands and the car's fine relief. `weakChip()` in `src/render/gpu.js` now believes the name of a
dedicated card. The automatic choice of the preset still goes by the time (`env.js`).

## Frame rate

Frame pacer and automatic resolution off, on mains power, runs of before and after alternate.
"Before" is Stage C with the first version of the houses; "after" has the cars and the second one.

| Setup | Before | After |
| --- | --- | --- |
| Intel UHD, Medium, 1280x720, Suncoast | 56.5, 57.5 | 57.6, 59.2 |
| RTX 3050, High, 1920x1080, Seedline (city) | 111.4, 115.6 | 114.6, 112.7 |
| RTX 3050, High, 1600x900, Free Roam | 111.0, 100.0, 107.9 | 101.1, 108.6, 106.0 |
| Intel UHD, Medium, 1280x720, Free Roam | 62.3, 59.3 | 66.7, 59.7 |

8 s per run on the circuits, 7 s in Free Roam. Runs made while the laptop was on battery or had just been
plugged in were thrown away: both versions ran at half speed.

## Checks

- Free Roam: driving, parked, night with rain (head and rear lamps), a parked car rammed.
- All four circuits; Low, Medium on the integrated chip, High, Ultra; file missing.
- `tools/world/check.mjs` and `tools/city/check.mjs`: no faults. Built again: same file, byte for byte.

## Known issues

1. Nobody sits in the cars (drivers are Stage E).
2. Parked cars of one size look alike on one circuit: each theme uses one of the two designs.
3. On Medium, parked cars right beside the camera lack door lines and handles.
4. Number plates are blank, and the load bay of the panel van cannot be seen into.
5. Colours are those of the first cars.

## Build it again

```
blender -b --factory-startup -P tools/blender/traffic/tf_build.py -- --preview <folder>
```
