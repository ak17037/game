# People: pedestrians and drivers

Twelve original characters on one skeleton, ten movements, drivers in the street cars, and a race
driver whose head moves. In the game's source since 29 December 2026 (Stage E).

![Characters](people/front_a.jpg)
![Characters](people/front_b.jpg)
![Faces](people/faces_a.jpg)
![Movements](people/clips.jpg)

| Before | After |
| --- | --- |
| ![](people/before-walk.jpg) | ![](people/after-walk.jpg) |
| ![](people/before-face.jpg) | ![](people/after-face.jpg) |
| (Medium, the next level of detail) ![](people/before-far.jpg) | ![](people/after-far.jpg) |
| ![](people/before-car.jpg) | ![](people/after-car.jpg) |

![Clay](people/clay.jpg)
![Wireframe](people/wireframe.jpg)
![Wet night, Medium](people/after-night-rain.jpg)

## Files

| What | Where |
| --- | --- |
| Model, skeleton, clips | `assets/life/people_v2.glb` (1.46 MB, Draco, no textures; loaded in Free Roam only) |
| Editable source (not in git) | `assets-src/people/people.blend` |
| Scripts | `tools/blender/people/pp_build.py` (about 50 s), `pp_check.py` |
| In the game | `src/render/life/people.js` (loading, who moves how), `src/render/life/crowd.js` (drawing) |
| Drivers of street cars | `tfSit` in `src/render/trafficSkin.js`, switched on in `src/render/life/cars.js` |
| Race driver's head | `look` in `src/render/gtCar.js` |
| Without the file | the first six people, `assets/life/people.glb` |

## Numbers

| Level | Triangles | Average |
| --- | --- | --- |
| 0, near | 8,019 to 10,269 | 9,147 |
| 1, middle | 1,304 to 1,655 | 1,475 |
| 2, far and shadows | 441 to 594 | 517 |

The first people had about 2,900 / 720 / 270. 19 bones, at most two per vertex. One material.
Clips at 30 frames a second: idle, telephone, talk, folded arms, filming (4 s each); walk, walk with
telephone, hands in pockets (1.07 s at 1.35 m/s); run, run in panic (0.67 s at 4.2 m/s).
The simulation still knows only idle, walk and run; `moveFor` picks the version for each person.

Drivers of street cars cost no triangles: the glass finds them along the line of sight, as it finds
the seats. They hold the wheel and turn it. About four in ten cars carry a passenger. Parked cars are
empty.

Frames per second, before and after, on mains power, without frame limit:

| Where | Before | After |
| --- | --- | --- |
| Free Roam, Medium 1280x720, Intel UHD | 68.9, 68.9 | 68.4, 68.3 |
| Standing in a dense crowd, Medium, Intel UHD | 71.7, 71.2 | 69.7, 70.7 |
| Free Roam, High 1920x1080, RTX 3050 | 117.9, 117.4 | 118.7, 117.4 |
| Suncoast, Medium 1280x720, Intel UHD | 59.0, 56.3 | 58.7, 55.7 |
| Seedline, High 1920x1080, RTX 3050 | 113.2, 111.4 | 113.8, 113.5 |

The first version cost about 10 % in the dense crowd at Medium. Fewer triangles in levels 1 and 2 and
shorter distances at Low and Medium won that back. The two circuits were measured before
that cut; no pedestrians walk there, so only the race driver's head differs.

## Found and corrected on the way

- The pushing foot sank 6 to 9 cm into the ground, also in the first people (a wrong sign). Now at
  most 2 cm, and planted shoes slip 0.02 m/s walking and 0.10 m/s running.
  ![Walk and run](people/gait.jpg)
- The far models first lost arms and twisted legs, because hair and straps kept triangles the body
  needed. Points close together now join before thinning, and cap and bag have simpler solids.

## Known issues

- Faces hold up from about two metres. Closer they look modelled, not photographed: no skin texture,
  no moving eyes or mouth. Eyelids sit a little low.
- Trousers stretch between the thighs in the widest stride.
- Hands have separate fingers that do not move.
- In strong sideways light the weave of cloth can show a fine line pattern within a metre or so.
- Panic and filming were checked by switching them on by hand, not by driving at people.
- The race driver's head moves in the near model only; distant rivals keep it still. The neck
  restraint turns with the helmet.
