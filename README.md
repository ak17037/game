# Horizon Run

A browser racing game with a real vehicle model: four-wheel tyre physics at 240 Hz,
aerodynamic downforce and drag, ground effect, slipstream and DRS, and full race control
(start lights, track limits, flags, penalties, pit stops and championship points).

## Play

Open `index.html` in a browser. The bundles in `dist/` are prebuilt, so no server is needed.

Keys: W/S or arrows to drive, A/D to steer, Space handbrake, E/Q shift, F DRS, P pit,
C camera, B look back, R recover, Esc pause, K mute. In Free Roam M opens the city map; click a place
to be shown the way. On the menu pages Q and E switch pages. A gamepad works as well.

## Windows program

```
cd desktop
npm install
npm run pack      # builds the game, writes desktop/out/Horizon Run-win32-x64/Horizon Run.exe
npm run installer # the same, and one setup file: desktop/out/installer/Horizon-Run-Setup-<version>.exe
```

The program always draws on the fast graphics card; a browser on a laptop with two usually gets
the slow one. It starts in full screen (F11 or Alt+Enter switches, Alt+F4 quits, `--windowed`
starts in a window) and keeps its own saved game.

To release a version: set it in `package.json` and `desktop/package.json`, commit, then push an
annotated tag such as `v2.2.0`. GitHub builds the installer and puts it on the Releases page with
the tag's message (`.github/workflows/release.yml`).

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Main menu |
| `events.html` | Race setup: format, circuit, field, conditions and regulations |
| `garage.html` | Car selection, spec sheet, performance figures and livery |
| `tuning.html` | Car setup with live aero and balance readouts and a predicted lap |
| `tracks.html` | Circuit guide: map, elevation, corners and records |
| `race.html` | The race itself |
| `roam.html` | Free Roam: an open city with no race |
| `results.html` | Classification, lap chart, telemetry and stewards' decisions |
| `profile.html` | Career stats, personal records and recent sessions |
| `rules.html` | Rulebook and an explanation of the physics model |
| `settings.html` | Graphics, assists, camera, controls and audio |
| `credits.html` | Work by others in the game, with authors and licences |

## Look of the pages

`css/style.css` holds the shared look (colours and sizes at the top), `css/race.css` the HUD, briefing,
pause and map, `css/coast.css` Coast Run. It is built like road signage: asphalt, road paint, one amber,
DIN lettering; no gradients, glows or spaced capitals. The pictures in `assets/ui/` were taken in the game.

## Develop

```
npm install
npm run build     # bundle src/pages/*.js into dist/
npm run serve     # rebuild on change and serve on http://localhost:5173
```

Source layout: `src/core` (vehicle physics, track, AI, race control, save data),
`src/render` (lighting, world, car models, effects), `src/game` (input, audio, camera, HUD),
`src/ui` (shared page components) and `src/pages` (one entry per page).

### Rendering

`src/render/env.js` holds the quality table (what Low, Medium, High and Ultra switch on) and the
frame-rate guard, which sheds effects when frames run long and gives them back when there is time.
Without a chosen preset, a short speed test of the graphics card picks one (`gpu.js`).
The scene is drawn at a share of the screen's resolution and put together over several frames, so the
picture on screen always has the screen's full resolution.

| Part | Where |
| --- | --- |
| Sharpness: temporal anti-aliasing and upscaling; texture detail | `post/temporal.js`, `sharp.js` |
| Frame: resolve, mist, bloom, sun rays, depth of field, motion blur, haze, grading | `post/` |
| Colour profile for each time of day and weather | `looks.js` |
| Cascaded sun shadows: the world's maps are kept, the cars' maps drawn every frame | `shadows.js` |
| All cars of the field in one set of draw calls | `fleet.js` |
| Data rewritten while driving, in three copies so that the driver never waits | `rotating.js` |
| Even frames on screens faster than 75 Hz | `pacer.js` |
| Terrain and tyre walls cut into tiles | `tiles.js` |
| Asphalt, turf, stone, paint; lamp light at night | `surface/` |
| Scanned materials: loading and tiers, what the ground is made of, marks on the road | `surface/scans.js`, `splat.js`, `decals.js` |
| Rooms behind windows (drawn in the wall's shader) | `scenery/materials.js` |
| Sea, ponds, streams, puddles and the ripple simulation | `water/` |
| Car reflections and door mirrors | `reflections.js` |
| Interior for the cockpit camera: arms, wheel, live display; its leather, suede and carbon | `cockpit.js`, `cockpitSkins.js` |
| Steam, dust, heat haze | `atmosphere.js` |
| Smoke, sparks, spray, drops, debris: pooled particles | `pool.js` |
| Motion blur of cars and wheels: their motion vectors; the blur itself, at half size, is `MOTION` in `post/shaders.js` | `motion.js` |
| Exhaust flames of all cars in one draw call, and the light they share; when an exhaust bangs | `flames.js`, `src/game/backfire.js` |
| Streets, buildings, plants, rocks and litter, placed around the track | `scenery/` |
| Tunnels: modules, light, portals | `structures/` |
| Static parts of the circuit, batched by material and place | `batcher.js` |
| Compact vertex formats | `pack.js` |
| Distant race cars as pictures | `carPictures.js` |

### The world comes from one number

`WORLD_SEED` in `src/core/seed.js` (or the World seed field on the Race page, or `race.html?seed=42`)
decides the generated street circuit, the city plan, every building, tree and hill, and the music.
Each system draws from its own stream, `stream(seed, 'name')`, so changing one does not move the
others. World code must not call `Math.random()`.

What is drawn each frame is narrowed down in steps: region, then 96 m tile, then object, each tested
against the view, the tunnel portals and a skyline of what nearer buildings and hills hide. What is
left is drawn at one of several levels of detail that dissolve into each other, down to pictures.
Press `I` in a race for the numbers, `F3` for the cost of a frame (CPU, GPU, draw calls, programs).

### Free Roam

`roam.html` is the race page (`src/pages/race.js`) without a race. The world seed lays out a city
2.5 km across: a street grid with arterials, a highway loop with one tunnel, a park with a lake and
the sea on one side.

| Part | Where |
| --- | --- |
| Roads, with the same interface as `Track`, so the vehicle model drives on them unchanged | `src/core/roam/roads.js` |
| Districts, buildings, street furniture, trees | `src/core/roam/city.js` |
| Solid boxes: what cars collide with, what the camera stays in front of | `src/core/roam/solids.js` |
| One 128 m chunk as plain arrays, built in a worker | `src/core/roam/chunk.js`, `src/workers/roam.js` |
| A session without laps, rivals or rules | `src/core/roam/session.js` |
| Chunks streamed around the camera, at most one handed to the graphics card per frame | `src/render/roam/stream.js` |
| Land, water, street materials; the scenery renderer with the city's catalogue | `src/render/roam/` |

#### City map

| Part | Where |
| --- | --- |
| Names of streets and districts, places worth driving to | `src/core/roam/places.js` |
| The quickest way along streets, ramps and the highway | `src/core/roam/route.js` |
| Paints land, sea, parks, trees, every building and the roads from the plan | `src/game/map/painter.js` |
| Full-screen map (M, or a click on the small one), small map, destination | `src/game/map/cityMap.js` |

The chase camera rises over cars that stand between it and the player (`overSight` in `solids.js`),
and tree crowns thin out close to it (`clearView` in `render/scenery/materials.js`).

#### Traffic and people

Free Roam's streets have traffic, pedestrians and working traffic lights. The behaviour has no
three.js in it, so it can be checked without a browser; the drawing is separate.

| Part | Where |
| --- | --- |
| Lanes, turns, signals, pavements and crossings, worked out from the city plan | `src/core/roam/life/network.js` |
| Cars: follow lanes, keep their distance, give way, avoid the player, crash and recover | `src/core/roam/life/traffic.js` |
| People: stroll, wait at crossings, jump clear of the player's car | `src/core/roam/life/walkers.js` |
| Cars on screen: one draw call per model and level of detail; wheels and lamps in the shader | `src/render/life/cars.js` |
| People on screen: skeletons for the nearest, a texture of bone matrices for all others | `src/render/life/crowd.js` |
| What gives way when hit: parked cars, lamps, signs, benches, young trees, each with its own mass and breaking speed | `src/core/roam/loose.js`, drawn by `src/render/life/loose.js` |
| Budget, signal lamps, contact shadows, headlamp beams | `src/render/life/index.js` |

How many there are follows from the quality level (`life` in `QUALITY`, `src/render/env.js`) and the
Traffic and Pedestrians settings (Off, Few, Normal, Many). The frame-rate guard halves both when
frames run long. The models and animations are made by Blender from code:

```
blender -b --factory-startup -P tools/life/cars.py      # assets/life/cars.glb
blender -b --factory-startup -P tools/life/people.py    # assets/life/people.glb: 6 characters, idle, walk, run
node tools/city/life.mjs --seed 17037 42                # jams? red lights? does anybody touch a pedestrian?
```

Add `-- --preview <folder>` to either Blender command to render preview pictures. Opened from
disk, the page has no traffic or people, as it has no Blender kit.

Scenery density and Scenery distance in Settings apply to the city too. Opened from disk, the page
builds chunks itself and does without the Blender kit and the tunnel.

The bins, kiosks and signs come from the scene "drone City" by John C. (CC BY 3.0, see the Credits page).
The source file is not in the repository: put it at `assets-src/drone-city.blend` to make the kit again.

```
blender -b --factory-startup --disable-autoexec assets-src/drone-city.blend -P tools/city/kit.py -- <temporary folder>
node tools/textures/encode.mjs <temporary folder> <path of the Godot 4.7 console program> kit
node tools/city/check.mjs --seed 17037 42       # repeatable? roads clear and connected? do walls stop cars?
```

### Cars and cockpits

`tools/cars/build_cars.py` makes the simpler cars and, with `cockpit.py`, one interior per car
(`assets/cars/<id>_cockpit.glb`). The interior is fitted to the finished body, so build it again
after changing a body. It is loaded for the player's car only.

```
node tools/cars/export_specs.mjs                                      # after changing car sizes in data.js
blender -b --factory-startup -P tools/cars/build_cars.py -- --only apex
blender -b --factory-startup -P tools/cars/build_cars.py -- --cockpits-only
```

### Art made in Blender

What stands on the road and beside it, in races and in Free Roam. Each script writes its file under
`assets/`; sizes, pictures and known flaws are in `docs/assets/`. Without a file the game falls back
to the simpler thing it had before.

| Thing | Scripts | Notes |
| --- | --- | --- |
| Player's and rivals' car | `tools/blender/car_gt_v2/` | [car_gt_v2.md](docs/assets/car_gt_v2.md) |
| Track, pits, stands | `tools/blender/track_kit/` | [track_kit.md](docs/assets/track_kit.md) |
| Trees, spectators | `tools/blender/trees/`, `tools/blender/crowd/` | [trees_crowd.md](docs/assets/trees_crowd.md) |
| Houses, shops, towers, street furniture | `tools/blender/city_kit/` | [city_kit.md](docs/assets/city_kit.md) |
| Street cars, driving and parked | `tools/blender/traffic/` | [street_cars.md](docs/assets/street_cars.md) |
| Pedestrians and drivers | `tools/blender/people/` | [people.md](docs/assets/people.md) |
| Grass, flowers, ferns, horizon | `tools/blender/plants/`, `tools/blender/skyline/` | [plants_skyline.md](docs/assets/plants_skyline.md) |

### World assets

The tunnel kit, trim sheet and baked ambient light are made by Blender from code:

```
blender -b --factory-startup -P tools/world/build.py -- trim 2048     # trim sheet: colour, normal, roughness and AO
blender -b --factory-startup -P tools/world/build.py -- tunnel 200    # tunnel modules and their light map
node tools/world/protos.mjs dump                    # hand the procedural buildings to Blender
blender -b --factory-startup -P tools/world/build.py -- light 256     # ambient light per vertex
node tools/world/protos.mjs pack
node tools/world/check.mjs --seed 17037 42          # repeatable? anything on the road or floating?
```

Run the three light steps again after changing a building or street-furniture model; until then the
changed model falls back to its painted shading.

### Scanned surfaces

`assets/surfaces/*.ktx2` are CC0 scans of asphalt, ground, walls and roofs, packed into texture
arrays (Basis Universal, all mip levels). Medium and up load them; on Low, with "Photographed
surfaces" off, or opened from disk, the generated patterns are used instead. Sources and how to make
the files again: [tools/textures/SOURCES.md](tools/textures/SOURCES.md).

### Sound

`src/game/audio.js` computes every sound (engines, tyres, wind, impacts, surroundings) and
`src/game/music.js` composes the music from the seed. There are no audio files.

It is visual only: collisions, grip and suspension come from `src/core`. Press `O` in a race for
photo mode.
