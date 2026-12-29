# Horizon Run: rules for Claude

A browser racing game (Three.js, Blender assets, Web Audio). The owner wants it to look and
feel like a real racing game, in the spirit of Forza Horizon and iRacing.

- The owner's original requests, word for word: [docs/REQUESTS.md](docs/REQUESTS.md). Read the
  matching section before working on an area; the rules below are the short version.
- How the code is laid out, how to build it, how to remake the Blender assets: [README.md](README.md).

## How to work

1. **Build it, do not describe it.** Every request is an implementation task inside the existing
   game. No separate demos, mockups, placeholders, plans instead of code, or lists of suggestions.
2. **Inspect first.** Read the code involved and fit the change into it. Do not replace working
   systems, the rendering engine or Three.js without need. Small modules, not one huge file.
3. **Finish and test each part before the next.** Run the build, fix every error, start the game and
   look at it. Never say something works without having tested it. Say plainly what is not done.
4. **Fix the cause.** When something is reported a second time, the last fix was not good enough:
   find out why with measurements before changing anything.
5. **Do not break what works.** Always keep: vehicle physics and the 240 Hz simulation, steering,
   braking, suspension, tyres, track collision, race control, cameras, controls, every page.
6. **Commit and push only when asked.** Then commit to `main` and push; Vercel publishes it. Check
   that the live site serves the new build.
7. **Everything original.** No real brands, car designs, maps or music. No personal details in the
   repository: it is public.

## Priorities when they conflict

1. The game works: no broken page, no crash, no hang, the car can be controlled.
2. A sharp picture at the screen's full resolution, with smooth edges.
3. 60 FPS or more, at every quality level, on the level's intended graphics card.
4. Effects (sun shafts, bloom, reflections, far detail). Give these up first when time is short.

Never win speed by emptying the world or by stretching a small picture over the screen.

## Look

- **Realistic, not flat or toy-like.** Light behaves as in real life at a race: no glare where none
  belongs, no overexposed corners, no crushed shadows, no strong orange-teal filter.
- **Sharp.** No blur on the car, road or background; no jagged or cut pixels. Gameplay depth of field
  and motion blur stay subtle and never hide the road.
- **Cars:** real supercar and race car proportions, panel gaps, a full interior (never hollow),
  a driver, layered metallic paint with fine flakes and clearcoat. Paint, glass and mirrors reflect
  the actual surroundings.
- **World:** dense and varied streets that follow the road's curves and height, districts, plants,
  street furniture, distant scenery. Nothing floats, overlaps, blocks the road or pops up ahead.
- **Road:** visible stones, cracks, patches, rubber, worn paint; readable markings.
- **Light and weather:** moving sun shadows, leaves that let light through and move in the wind, lit
  windows and street lamps at night, water with ripples, mist, steam and heat haze where they belong.
- **Tunnels** are real places to drive through: solid walls, lamps, eyes adapting to the dark.
- Pages and HUD are clean and aligned. Each panel has its own page. They must not look AI-made: no
  gradients, glows, neon, tiny spaced capitals or numbered cards (see "Look of the pages" in README.md).

## Driving

- Two models, switched in Settings: **Simple** (easy, the default) and **Real**.
- **The player steers, nobody else.** No hidden help that turns, brakes or takes junctions for them (a
  co-driver in 2.3.0 did, and the owner hated it). Let go of the keys and the car keeps its heading.
- The car turns left and right promptly, does not shake after small inputs, drifts when provoked
  and otherwise follows the corner. Keyboard and analog controllers both work.
- Cars hitting walls or each other bounce believably and never pass through.
- Rivals race at a steady, sensible speed and can be beaten.
- Race rules apply: flags, penalties, track limits, DRS, pit stops.

## Technical rules

- **World generation** uses the one seed (`WORLD_SEED` in `src/core/seed.js`) through named streams.
  Never `Math.random()` for the world. The same number always gives the same world.
- **Repeated things** are instanced or batched, share geometry and materials, and live in chunks.
  Never thousands of separate meshes, never one merged world.
- **Nothing is created per frame.** Short-lived effects come from pools (`src/render/pool.js`), sounds
  from the fixed voices in `src/game/audio.js`. Memory stays flat over many laps.
- **Detail** changes smoothly with distance, with some play so it does not flicker. Pictures of cars
  and buildings are only for far away.
- **Culling** may hide only what cannot be seen at all, and never affects physics.
- **Baked light** covers what stands still and only the ambient part. Sun, car shadows, headlights and
  reflections stay live, so nothing is lit twice.
- **Assets** are made by the Blender scripts in `tools/`, kept editable and compressed.
- **Sound and music** are computed with Web Audio and start after the first click. Keep volume and mute.
- **Quality levels** Low, Medium, High, Ultra all stay usable. The player picks Intel or RTX in the
  game's settings and should not need browser settings.

## Check before saying it is done

1. `npm run build` has no errors. `npm run serve` writes an unminified `dist/`; build again before
   committing (`dist/race.js` has about 5,000 lines when minified, about 50,000 when not).
2. **Open every page and click through it**, not only the race. Removing "unused" code once broke the
   Garage and Race setup pages: the search had missed a helper named `$$`.
3. Look at the race at the screen's true pixels while driving, not at a shrunken screenshot. Check the
   chase and cockpit cameras, day, night, rain and a tunnel.
4. Measure frame rate over a whole lap with the frame-rate guard on, on Suncoast and on the generated
   city. Repeat it: laptop graphics chips vary by about 3 ms. Compare with the build before.
5. `node tools/world/check.mjs --seed 17037 42` after any change to the world.
6. No console errors, no flicker, no rising memory.
7. Report the numbers as measured, including the bad ones.

## Not good enough yet

State on 29 December 2026. Update this list when something changes.

- Medium on Intel UHD graphics runs at 54 to 59 FPS on the circuits, not 60 (1280x720). Free Roam
  reaches 60 to 68 there; at 1920x1080 it was only about 47 when last measured.
- RTX 3050 at 1920x1080 (2.4.0): High 109 to 113 FPS in Free Roam and 116 on Suncoast, Ultra 98 in Free
  Roam. Ultra on the circuits has not been measured.
- Moving cars still have slightly rough edges on Medium: only High and Ultra have MSAA.
- Faces of pedestrians look modelled within two metres; trousers stretch in a wide stride.
- White flowers still stand in dense drifts on some verges.
- The road close to the car softens a little at speed.
- The cars look too bright inside tunnels.
- Nobody has listened to the generated music and judged it yet.

## Reference repositories

- Caveman: https://github.com/JuliusBrussee/caveman.git
