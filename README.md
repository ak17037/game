# Horizon Run

A browser racing game with a real vehicle model: four-wheel tyre physics at 240 Hz,
aerodynamic downforce and drag, ground effect, slipstream and DRS, and full race control
(start lights, track limits, flags, penalties, pit stops and championship points).

## Play

Open `index.html` in a browser. The bundles in `dist/` are prebuilt, so no server is needed.

Keys: W/S or arrows to drive, A/D to steer, Space handbrake, E/Q shift, F DRS, P pit,
C camera, B look back, R recover, Esc pause. A gamepad works as well.

## Pages

| Page | What it is |
| --- | --- |
| `index.html` | Home, with the current car and quick links |
| `events.html` | Race setup: format, circuit, field, conditions and regulations |
| `garage.html` | Car selection, spec sheet, performance figures and livery |
| `tuning.html` | Car setup with live aero and balance readouts and a predicted lap |
| `tracks.html` | Circuit guide: map, elevation, corners and records |
| `race.html` | The race itself |
| `results.html` | Classification, lap chart, telemetry and stewards' decisions |
| `profile.html` | Career stats, personal records and recent sessions |
| `rules.html` | Rulebook and an explanation of the physics model |
| `settings.html` | Graphics, assists, camera, controls and audio |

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

| Part | Where |
| --- | --- |
| Frame: resolve, mist, bloom, sun rays, depth of field, motion blur, haze, grading | `post/` |
| Colour profile for each time of day and weather | `looks.js` |
| Cascaded sun shadows | `shadows.js` |
| Asphalt, turf, stone, paint; lamp light at night | `surface/` |
| Sea, ponds, streams, puddles and the ripple simulation | `water/` |
| Car reflections and door mirrors | `reflections.js` |
| Steam, dust, heat haze, soft particles | `atmosphere.js`, `effects.js` |
| Motion vectors of cars and wheels | `motion.js` |
| Streets, buildings, plants, rocks and litter, placed around the track | `scenery/` |

It is visual only: collisions, grip and suspension come from `src/core`. Press `O` in a race for
photo mode.
