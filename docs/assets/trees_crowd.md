# Trees and crowd

Fourteen tree species for the circuits and Free Roam, and the people in the grandstands. In the
game's source since 29 December 2026.

![Trees](trees_crowd/row_a0.jpg)
![Crowd](trees_crowd/after-crowd.jpg)

## Files

| What | Where |
| --- | --- |
| Tree shapes | `assets/trees/trees.glb` (0.68 MB, Draco, no textures) |
| Leaves, needles, bark | `assets/trees/foliage.webp` (1.2 MB, 4096 x 2048) |
| Spectators | `assets/life/crowd_look.webp`, `crowd_shape.webp` (0.86 MB together, 2048 x 2048) |
| Editable sources (not in git) | `assets-src/trees/`, `assets-src/crowd/`, scans in `assets-src/scans/` |
| Scripts | `tools/blender/trees/`, `tools/blender/crowd/` |
| In the game | `src/render/scenery/trees.js`, `foliageAtlas.js`, `vegetation.js`, `index.js`; `src/render/spectators.js`; hooked up in `src/render/world.js` |
| Without the files | the trees and the painted crowd the game had before |

## Trees

Leaf cards carry twigs put together from scanned leaves (oak, beech, lime, birch, maple, fir) on
trunks with scanned bark. Two thirds of the cards lie along the outline of the crown, the rest
point outwards. Beyond the second shape the game takes its own picture of the first.

| Species | Triangles near | Second shape | Species | Near | Second shape |
| --- | --- | --- | --- | --- | --- |
| oak | 2,192 | 428 | pine | 1,586 | 278 |
| lime | 2,266 | 442 | stone pine | 2,078 | 362 |
| small round street tree | 1,150 | 210 | cypress | 1,336 | 248 |
| plane | 1,970 | 342 | spruce, large / small | 1,554 / 1,314 | 350 / 310 |
| beech | 2,296 | 448 | fir | 1,410 | 330 |
| birch | 1,670 | 302 | palm, low / tall | 540 / 508 | 72 / 68 |

On Low, Medium and integrated chips the full shape ends at 20 % and the second at 28 % of the usual
distance, and the leaf sheet has a quarter of the pixels (11 MB of graphics memory instead of 43;
the sheet of the old trees had 11).

## Crowd

Every person is one card that turns to the camera and shows one of 180 pictures: 12 outfits,
sitting, clapping or cheering, from five sides. The pictures were rendered from the six characters
of Free Roam (`tools/life/people.py`). A second picture holds the direction of the surfaces, so sun,
shade and lamps are real. Shirts take one of 16 colours. People change pose every few seconds, and
more of them jump up when the camera passes. Seats taken: about 82 % on High and Ultra, 59 % on
Medium, 50 % on Low.

## Frame rate

Golden hour, eight cars, the game drives itself. Headless Chrome, other programs open. Runs of
before and after alternate. "Before" is the game with the track kit, but with the old trees and crowd.

Frame pacer and automatic resolution off, chase view, 10 s each:

| Setup | Before | After |
| --- | --- | --- |
| Intel UHD, Medium, 1280x720, Suncoast | 59.4, 59.7 | 57.8, 59.3 |
| Intel UHD, Medium, 1280x720, Ironwood (forest) | 54.3, 58.5 | 58.6, 58.6 |
| RTX 3050, High, 1920x1080, Suncoast, start straight | 107.6, 110.5 | 111.7, 112.2 |
| RTX 3050, High, 1920x1080, Ironwood | 118.0, 116.0 | 115.9, 115.0 |
| RTX 3050, Ultra, 1920x1080, Ironwood, one run each | 115.0 | 117.7 |
| RTX 3050, High, 1600x900, Free Roam, 7 s each | 116.7, 117.9 | 117.4, 117.4 |

As played, pacer on, Intel UHD, Medium, Suncoast, mean of three runs of 8 s: chase 56.3 before and
57.6 after, cockpit 59.5 before and 59.3 after. In both versions the frame-rate guard switches off
effects (sun shafts, reflections, shadow detail) in most runs: this chip is at its limit at Medium,
with or without the new trees.

## Checks

- All four circuits; noon, golden hour, dusk, morning, night, rain; Low, Medium, High; Free Roam; garage.
- With the files missing the old trees and the old crowd return, with a warning in the console.
- `node tools/world/check.mjs --seed 17037 42`: no faults on any circuit.
- Everything built again from the scripts gives the same files, byte for byte.

## Known issues

1. Close to the camera, single leaf cards show as flat, and pines look coarse.
2. Every tree of a species has the same shape; only turn, size and tint differ.
3. The spectators are pictures: from a camera inside the stand they would look flat. They cast no shadow.
4. The pictures change in five steps as the camera goes by, without a blend.
5. Only six faces and body shapes, so near stands repeat them.
6. Grass tufts, flowers and ferns are still the old drawn ones (Stage F).
7. The leaves move only a few centimetres: the temporal smoothing smears anything faster.

## Build it again

```
python tools/blender/trees/tr_textures.py
blender -b --factory-startup -P tools/blender/trees/tr_build.py -- all
blender -b --factory-startup -P tools/blender/crowd/cr_build.py
python tools/blender/crowd/cr_sheet.py
```

## Changed later

29 December 2026: the spectators are photographed from the twelve people of `people_v2.glb`
([people.md](people.md)) in place of the first six.
