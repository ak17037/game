# What the owner asked for

The requests that shaped Horizon Run, in order. Text in quotes and boxes is copied word for word,
spelling included; entries marked *(shortened)* are summaries because the full text was not kept.
The rules drawn from them are in [CLAUDE.md](../CLAUDE.md).

## Contents

- [First version, controls and physics](#first-version-controls-and-physics)
- [1. Procedural racing environment](#1-procedural-racing-environment)
- [2. Supercar in Blender](#2-supercar-in-blender)
- [3. Rendering, lighting and materials](#3-rendering-lighting-and-materials)
- [4. Procedural open world](#4-procedural-open-world)
- [After that](#after-that)

## First version, controls and physics

> this is a basic blueprint of a racing car game made this a realistic high graphics game with proper ruling and physics and aerodyknamic rules applying each time and also made animation smooth and realistic with proper lighting shodowing texturing movements etc and also builds more panels and give each panel separate page and also redesign it proeprly

> the game is hanging and i can't control the cars properly it move unexpectely and graphics is not that good fix the hanging and controls alongside better graphics

> made it also for rtx graphics card also(option for user to choose intel or rtx) and why the design of car is hallow from inside and why there so much brightlighting as some corners and directly come from sun i didn't saying to remove it but make it real how exactly the atmosphere is present in real life racing like in f1 and also a little redesign of the given pic and also fix the lap board(scoreboard) to fix the design and alignment it is disorted

> is you using real physics in it or not and make graphics setting own meaning user do not have to change the browser setting to play with rtx

*(shortened)* The car body should not move on a flat plane: make it like real iRacing. Fix the collision between car and boundary, which sometimes goes beyond it and does not reflect and bounce realistically.

> why it is hard to move the car left and right while driving and if you do testing do not waste time more than 5 min only for this

*(shortened)* On large straights the cars bunch up and speed changes are very inconsistent: work on the opponents. Add analog control support.

> add the SEO tags and sitemap for racinggame-hazel.vercel.app

> not now firstly fix his left right turning properly i asked you many times it is not good and why the car is not drifitting proeprly ...

*(shortened)* Put other things aside and work fully on the graphics; use Blender. Make a new car design and the drivers from scratch, inspired by real F1 and other race cars.

A Lighthouse report for `/race` was also sent on 17 December 2026: performance 57, total blocking time
4,500 ms, accessibility 91 (colour contrast), best practices 100, SEO 100.

> add simple physics in it so that user can switch between simple or real physics due to unstable controlling handler and steering it doesn't move left right properly when do while playing and it also shakes frequently when a litlle left-right move is done and it doesn't drift and turn around corners as expected it goes out of track and also no player is able to beat the bot so fix every problem

> firstly fix the frame rate is let down to less than 30 which is not good at ultra graphics or at any graphics setting keep it at 60+ then commit and push it

## 1. Procedural racing environment

````text
TASK: Build a Massive Procedurally Generated Racing Environment Using GPU Instancing
I want you to transform the existing environment of my Horizon Run racing game into a rich, detailed, immersive open-world racing environment inspired by Forza Horizon.
This is an actual implementation task, NOT a design proposal. Inspect the entire existing rendering and world-generation architecture first, understand how the road, track, camera, lighting, and vehicle interact, and then implement the system directly into the project.
1. PRIMARY OBJECTIVE
Build the entire visible street environment using procedural generation and thousands of intelligently distributed objects.
The world must no longer look empty, repetitive, or artificially constructed.
Generate a convincing racing environment containing:

* Hundreds or thousands of buildings and houses.
* Dense rows of residential and commercial buildings.
* Trees, bushes, grass, and vegetation.
* Streetlights, electricity poles, and overhead cables.
* Roadside barriers, fences, walls, and guardrails.
* Sidewalks, curbs, road markings, and pedestrian infrastructure.
* Shops, restaurants, petrol stations, and roadside structures.
* Billboards, advertisements, signboards, and traffic signs.
* Parking areas, driveways, and street furniture.
* Distant buildings, hills, mountains, and environmental scenery.

The environment should create the feeling of driving through a large, believable, populated world.
2. GPU INSTANCING — CRITICAL REQUIREMENT
Implement a proper GPU-based procedural instancing architecture using Three.js.
Use:

* THREE.InstancedMesh
* Shared geometries and materials.
* Object pooling where appropriate.
* Reusable building and vegetation prototypes.
* Batched rendering.
* Frustum culling.
* Spatial chunking.
* Distance-based level of detail (LOD).

Do NOT create thousands of independent THREE.Mesh objects.
Instead, generate reusable object prototypes and distribute their instances throughout the environment.
Organize instances into efficient batches based on:

* Geometry.
* Material.
* Object category.
* Spatial chunk.
* LOD level.

Use efficient instance matrix updates and avoid unnecessary allocations during gameplay.
3. PROCEDURAL STREET GENERATION
Build a procedural street-decoration system that follows the actual existing road and track geometry.
IMPORTANT: Do not assume the road is a straight line.
Analyze the existing track representation and generate roadside objects along its actual curves and elevation changes.
For every road segment:

* Calculate the local road direction and perpendicular roadside directions.
* Place buildings on both sides of the road where appropriate.
* Generate sidewalks and roadside boundaries.
* Distribute trees and vegetation with controlled randomness.
* Place streetlights at consistent intervals.
* Add fences, walls, signs, and decorative structures.
* Vary the distance between buildings.
* Create occasional open areas, intersections, parking spaces, and commercial zones.

Objects must follow the terrain and road elevation correctly.
Never place buildings, trees, or other solid objects directly on the drivable racing surface.
4. REALISTIC ENVIRONMENT DESIGN
Avoid the obvious procedural-generation problem where everything looks like the same repeated asset.
Create multiple variations of each object category.
BUILDINGS:

* Small residential houses.
* Modern villas.
* Apartment buildings.
* Commercial shops.
* Large commercial structures.
* Warehouses.
* Petrol stations.
* Industrial buildings.

Vary their:

* Width and height.
* Architecture.
* Roof shapes.
* Colors.
* Facades.
* Windows.
* Doors.
* Balconies.
* Decorative elements.

VEGETATION:

* Multiple tree silhouettes and sizes.
* Different tree heights.
* Bushes and grass.
* Dense roadside vegetation.
* Distant forests.

STREET DETAILS:

* Different streetlight designs.
* Multiple billboard designs.
* Road signs.
* Traffic signals.
* Utility poles.
* Fences.
* Barriers.
* Roadside decorations.

Use seeded procedural randomness so the world remains consistent between reloads.
5. SPATIAL CHUNKING AND WORLD STREAMING
Divide the environment into spatial chunks.
Each chunk should independently manage its generated objects and rendering batches.
Implement:

* Generation of nearby chunks.
* Preloading of upcoming chunks.
* Removal or deactivation of distant chunks.
* Reuse of chunk resources.
* Camera-distance-based visibility.
* Chunk-level frustum culling.
* Configurable generation distance.

The player should be able to drive continuously without seeing empty areas appear ahead.
Do not regenerate the entire world every frame.
Generate chunks only when required and reuse existing generated data.
6. LEVEL OF DETAIL (LOD)
Implement multiple levels of visual complexity.
LOD 0 — Near:

* Detailed buildings.
* Windows, doors, roofs, and facade elements.
* Detailed vegetation.
* Full street decorations.

LOD 1 — Medium:

* Simplified building geometry.
* Reduced decorative details.
* Simplified vegetation.

LOD 2 — Far:

* Low-poly buildings.
* Simplified trees.
* Minimal geometry.

LOD 3 — Very Far:

* Extremely simplified environmental silhouettes or appropriate distant scenery representations.

Transition between LOD levels smoothly where practical.
Do not allow distant objects to consume the same rendering resources as nearby objects.
7. PERFORMANCE REQUIREMENTS
Performance is as important as visual quality.
Target a smooth 60 FPS on a reasonably capable desktop GPU.
Implement:

* Instanced rendering.
* Minimal draw calls.
* Shared materials and geometries.
* Efficient chunk visibility checks.
* LOD management.
* Reusable object buffers.
* Controlled shadow casting.
* Efficient resource disposal.
* No unnecessary per-frame object creation.
* No memory leaks.
* No uncontrolled geometry generation.

Do not enable expensive real-time shadows on thousands of individual objects.
Use selective shadow casting, baked or simulated shading where appropriate, and distance-based shadow quality.
Add performance diagnostics where useful:

* FPS.
* Visible chunks.
* Total generated instances.
* Draw calls.
* Triangle count.

Make generation density and rendering distance configurable.
8. VISUAL QUALITY
The final environment should resemble a polished open-world racing game rather than a simple Three.js demonstration.
Pay attention to:

* Environmental depth.
* Building density.
* Natural object distribution.
* Roadside variation.
* Realistic proportions.
* Lighting consistency.
* Atmospheric perspective.
* Terrain integration.
* Visual continuity while driving at high speeds.

Avoid obvious repetition, floating objects, overlapping buildings, roads blocked by props, and objects appearing suddenly in front of the player.
9. STRICT PROJECT INTEGRATION RULES
Before writing code:

1. Inspect the existing src/render architecture.
2. Identify the current world, road, track, camera, and lighting implementations.
3. Identify how the racing scene initializes and updates.
4. Understand how track geometry and elevation are represented.
5. Identify existing assets and reusable geometry.
6. Determine where the procedural generation system should integrate.

Then implement the feature using the existing project architecture.
IMPORTANT:

* Preserve the existing vehicle physics.
* Preserve the 240 Hz physics simulation.
* Do not break vehicle-road collision behavior.
* Do not change steering, braking, suspension, or tyre physics.
* Preserve existing race functionality.
* Preserve existing cameras and controls.
* Preserve all existing pages and functionality.
* Do not replace the entire rendering engine.
* Do not create a separate disconnected demo.
* Do not unnecessarily rewrite working systems.

Use the existing Three.js dependency.
Create clean, modular source files rather than putting the entire system in one enormous file.
10. IMPLEMENTATION AND VERIFICATION
Do not stop after creating a few sample buildings.
Actually implement the complete procedural environment system.
After implementation:

1. Run the project build.
2. Resolve all build errors.
3. Run the game.
4. Verify the environment renders correctly.
5. Verify that generated objects follow road curves.
6. Verify that buildings and vegetation do not obstruct the road.
7. Verify chunk loading and unloading.
8. Verify that instancing is genuinely being used.
9. Check for memory leaks and unnecessary allocations.
10. Verify that the existing racing physics and controls still work.

If an existing system prevents a particular feature, adapt the implementation to the actual architecture instead of creating fake functionality.
11. FINAL EXPECTED RESULT
When I start a race, I want to see a rich, continuous racing environment:

* Dense streets with buildings on both sides.
* Thousands of procedurally distributed environmental objects.
* Realistic roadside vegetation.
* Streetlights, signs, billboards, fences, and infrastructure.
* Different architectural styles and environmental zones.
* Distant scenery that creates a sense of a massive world.
* Smooth transitions between generated chunks.
* High visual quality without destroying performance.

MOST IMPORTANT: Build the actual feature inside my existing game. Do not just explain how to build it, create a prototype, or give me a list of suggestions. Inspect, implement, integrate, build, test, and fix it.
Prioritize a complete working implementation over superficial visual changes.
````

## 2. Supercar in Blender

````text
MASTER TASK: CREATE A AAA-QUALITY CUSTOM SUPERCAR IN BLENDER AND INTEGRATE IT INTO HORIZON RUN
Repository: https://github.com/ak17037/game
You have access to BOTH:

1. My existing Horizon Run game repository.
2. Blender through your connected coding-agent environment.

Use Blender as the primary 3D modelling, geometry creation, material authoring, UV mapping, and asset-production environment.
Use Three.js as the real-time game rendering engine.
I currently do not have a proper 3D car model. You must create a complete original, detailed, premium-quality sports car from scratch in Blender and integrate it into my existing racing game.
This is a full 3D asset-production task, not a simple procedural placeholder generation task.
The final result should approach the visual quality of a professionally modelled open-world racing-game vehicle.
PHASE 1 — PROFESSIONAL AUTOMOTIVE DESIGN IN BLENDER
First, design an original modern hypercar.
Do not copy an existing manufacturer's exact vehicle design.
Create a cohesive automotive design with:

* Aggressive front fascia.
* Sculpted aerodynamic hood.
* Deep front air intakes.
* Detailed LED headlights.
* Smooth front fenders.
* Wide muscular wheel arches.
* Sculpted side body panels.
* Functional-looking side air intakes.
* Realistic door geometry.
* Properly proportioned greenhouse and roof.
* Detailed windshield.
* Side windows.
* Rear engine cover.
* Rear diffuser.
* Sporty rear spoiler.
* Detailed taillights.
* Exhaust outlets.
* Aerodynamic side skirts.

DESIGN REQUIREMENTS:

* Realistic supercar proportions.
* Symmetrical construction.
* Smooth body curvature.
* Clean transitions between body panels.
* Consistent surface quality.
* Proper automotive proportions and dimensions.
* Realistic panel gaps.
* No visible mesh intersections.
* No primitive-looking bodywork.

Use Blender's modelling tools, modifiers, curves, mesh editing and custom geometry as appropriate.
Use subdivision modelling where appropriate, with supporting topology to maintain sharp automotive edges.
Create separate objects for components that need independent animation or materials.
Do not make the entire vehicle one undifferentiated mesh.
PHASE 2 — COMPLETE VEHICLE COMPONENTS
Create the following as separate, properly positioned Blender objects.
BODY:

* Main chassis/body shell.
* Hood.
* Front bumper.
* Rear bumper.
* Front fenders.
* Rear fenders.
* Doors.
* Side skirts.
* Rear diffuser.
* Spoiler.
* Grilles and vents.

WHEELS:

* Four alloy rims.
* Four rubber tyres.
* Tyre tread.
* Brake discs.
* Brake calipers.
* Wheel hubs.
* Lug nuts.

LIGHTS:

* Headlight housings.
* LED elements.
* Rear light housings.
* Brake light elements.
* Indicators.

GLASS:

* Windshield.
* Rear glass.
* Side windows.

INTERIOR:

* Dashboard.
* Steering wheel.
* Driver seat.
* Passenger seat.
* Centre console.
* Instrument cluster.
* Door panels.
* Gear selector.
* Pedals.

All components must have correct proportions and placements.
PHASE 3 — PROFESSIONAL AUTOMOTIVE MATERIALS
Create a complete material library in Blender.
CAR PAINT:
Develop a layered premium automotive paint appearance.
Use:

* Rich metallic base paint.
* Fine metallic microflake appearance.
* Glossy clearcoat.
* Subtle pearlescent variation.
* Controlled roughness.
* High-quality reflections.

Create a dedicated material named `M_CarPaint`.
Create additional materials:

* M_Glass
* M_TyreRubber
* M_Alloy
* M_CarbonFiber
* M_BrakeDisc
* M_BrakeCaliper
* M_Headlight
* M_Taillight
* M_InteriorLeather
* M_InteriorPlastic
* M_Chrome

IMPORTANT:
Do not assume every Blender shader feature will transfer perfectly to Three.js.
Create a Blender appearance preview, but also build Three.js-compatible material equivalents.
The final in-game automotive paint must be implemented using Three.js MeshPhysicalMaterial and a custom shader extension for metallic flakes where necessary.
Preserve material names and useful texture maps during export.
PHASE 4 — ADVANCED METALLIC MICROFLAKE SHADER
Create a dedicated automotive paint shader for the Three.js game.
The paint must have:

1. Deep metallic base color.
2. Thousands of tiny metallic flakes.
3. Angle-dependent sparkle.
4. Glossy clearcoat reflections.
5. Independent clearcoat roughness.
6. Subtle pearlescent color response.
7. Environment-dependent reflections.

Use a deterministic procedural flake pattern in shader space.
Flakes should be extremely small and should appear as fine metallic sparkle rather than obvious glitter.
Expose runtime parameters:

* baseColor
* metallic
* roughness
* clearcoat
* clearcoatRoughness
* flakeDensity
* flakeSize
* flakeStrength
* pearlIntensity

Implement multiple paint presets.
Do not depend entirely on Blender procedural nodes because they may not export to GLB.
Bake necessary texture information or reproduce the material behavior in Three.js.
PHASE 5 — BLENDER UV AND TEXTURE WORKFLOW
Properly UV unwrap the vehicle.
Create optimized texture maps:

* Base color.
* Normal.
* Roughness.
* Metallic.
* Ambient occlusion.
* Emissive.
* Carbon-fibre detail where appropriate.

Use texture atlases where practical.
Ensure consistent texel density and no obvious UV stretching.
Use appropriate texture resolutions without wasting GPU memory.
Use Blender baking when it provides better results than real-time procedural materials.
PHASE 6 — RIGGING AND VEHICLE HIERARCHY
Create a clean vehicle hierarchy suitable for real-time gameplay.
Suggested structure:
CarRoot

* Body
* FrontLeftWheel
* FrontRightWheel
* RearLeftWheel
* RearRightWheel
* SteeringWheel
* Headlights
* Taillights
* Interior
* Mirrors
* Spoiler

Set object origins and local axes correctly.
Ensure wheel pivots are positioned at their actual rotation centres.
Front wheels must support steering and rotation.
All four wheels must support suspension movement.
The visual model must be compatible with the existing vehicle physics system.
Do not modify the existing physics calculations unnecessarily.
PHASE 7 — LOD AND GAME-READY OPTIMIZATION
Create three versions:
LOD0:

* Full detailed exterior.
* Detailed wheels.
* Interior.
* Fine geometry.
* Full visual materials.

LOD1:

* Reduced polygon count.
* Simplified interior.
* Reduced small details.

LOD2:

* Simplified distant model.
* Minimal geometry.
* Optimized materials.

Use Blender decimation and manual simplification where appropriate.
Preserve the car's silhouette and visual quality.
Apply transforms, clean geometry and remove unused objects.
PHASE 8 — EXPORT FROM BLENDER
Export the final vehicle as optimized GLB/glTF.
Suggested asset structure:
public/assets/vehicles/

* horizon_supercar.glb
* horizon_supercar_lod1.glb
* horizon_supercar_lod2.glb

Also save the editable Blender source file:

* horizon_supercar.blend

Ensure:

* Correct scale.
* Correct orientation.
* Correct origins.
* Correct object hierarchy.
* Correct material assignments.
* Correct UVs.
* Valid texture references.
* No missing assets.
* No unnecessary hidden geometry.

Use mesh compression and texture compression where supported by the project's loader.
PHASE 9 — THREE.JS GAME INTEGRATION
Inspect the existing Horizon Run architecture before integration.
Integrate the exported GLB into the actual player vehicle.
Implement:

* GLTFLoader integration.
* Asset caching.
* Correct model scaling.
* Correct vehicle positioning.
* Wheel rotation.
* Front-wheel steering.
* Suspension animation.
* Brake light response.
* Headlight activation.
* Camera compatibility.
* LOD switching.

Maintain a clear separation between visual geometry and physics collision geometry.
The model must follow the actual vehicle physics state.
Preserve:

* 240 Hz physics.
* Suspension.
* Steering.
* Braking.
* Tyre dynamics.
* Existing controls.
* Race systems.
* Existing cameras.

Do not replace the physics vehicle with the Blender model.
PHASE 10 — FINAL VISUAL PRESENTATION
Create a premium visual appearance.
The vehicle must look impressive under:

* Daylight.
* Sunset.
* Overcast lighting.
* Nighttime lighting.

Ensure the metallic flakes become visible in appropriate highlights.
Ensure clearcoat reflections respond to the environment.
The body should not look like plastic, flat painted metal, or an untextured low-poly mesh.
PHASE 11 — ACTUAL TESTING
Do not stop after creating the Blender file.
You must:

1. Save the editable Blender project.
2. Export the GLB.
3. Integrate it into the game.
4. Run the production build.
5. Launch the actual racing game.
6. Inspect the vehicle from multiple angles.
7. Verify wheel steering and rotation.
8. Verify suspension animation.
9. Verify material appearance.
10. Fix geometry, material and integration issues.

If Blender scripting is available, use Python scripts to automate repeatable modelling, material creation, scene organization, export and validation tasks.
However, do not sacrifice model quality just to automate everything.
FINAL REQUIREMENT:
Deliver an original, professionally modelled, detailed 3D supercar created in Blender, with an editable `.blend` source file, optimized GLB assets, premium automotive paint, metallic microflakes, clearcoat reflections, detailed wheels, interior, and full integration into Horizon Run.
Do not give me instructions for doing this manually.
Perform the work using the available Blender and coding-agent tools.
Do not report completion until the actual model has been created, exported, integrated and tested.
````

## 3. Rendering, lighting and materials

````text
MASTER TASK: AAA OPEN-WORLD RACING GAME RENDERING, LIGHTING, MATERIALS & ENVIRONMENTAL EFFECTS OVERHAUL
PROJECT: HORIZON RUN
REPOSITORY: https://github.com/ak17037/game
I want to transform Horizon Run into a visually rich, photorealistic open-world racing game inspired by the visual quality of Forza Horizon.
This task covers the COMPLETE GAME WORLD, not just the car.
Use Blender for creating and optimizing 3D assets where appropriate, and Three.js for real-time rendering, shaders, lighting, procedural scattering, reflections, post-processing and environmental effects.
You must inspect the existing repository and integrate all features into its actual architecture.
This is an implementation task. Do not just create a visual mockup or isolated rendering demonstration.
1. COMPLETE PROCEDURAL ENVIRONMENT — ALL ASSETS
First, ensure the procedural world-generation system covers the ENTIRE environment.
Do not restrict procedural instancing to buildings and large trees.
Generate and distribute thousands of environmental objects, including:
VEGETATION:

* Individual trees and tree variations.
* Leaves and foliage.
* Small plants.
* Bushes.
* Grass blades.
* Grass clusters.
* Wildflowers.
* Ground cover.
* Fallen leaves.
* Small branches.
* Forest vegetation.

BUILDINGS AND ARCHITECTURE:

* Residential houses.
* Modern villas.
* Apartment buildings.
* Commercial buildings.
* Shops.
* Warehouses.
* Petrol stations.
* Industrial structures.
* Fences.
* Walls.
* Rooftop details.
* Windows and doors.
* Chimneys.
* Balconies.

OUTDOOR ENVIRONMENT:

* Rocks.
* Pebbles.
* Large boulders.
* Terrain details.
* Roadside vegetation.
* Mountains.
* Hills.
* Distant forests.
* Water bodies.
* Ponds.
* Streams.
* Roadside drainage.
* Ground debris.

STREET INFRASTRUCTURE:

* Streetlights.
* Electricity poles.
* Traffic signs.
* Billboards.
* Road barriers.
* Guardrails.
* Sidewalks.
* Curbs.
* Road markings.
* Roadside furniture.

Use GPU instancing, shared geometry, material batching, spatial chunking and distance-based LOD.
Ensure grass, leaves, trees and small environmental objects are also efficiently instanced.
Create natural variation in scale, rotation, color, density and placement.
Avoid visible repetition, floating objects, unnatural patterns and objects intersecting the road.
2. ADVANCED ENVIRONMENT LIGHTING
Implement a physically convincing lighting system.
Use a combination of:

* Dynamic directional sunlight.
* Hemisphere or ambient lighting.
* Environment lighting.
* Image-based lighting.
* Soft fill lighting.
* Key lighting.
* Rim lighting.
* Practical lights.
* Atmospheric lighting.

SOFTBOX / STUDIO LIGHTING:
For the vehicle showcase and garage environments, create professional softbox-style lighting.
Implement:

* Large soft key lights.
* Fill lights.
* Rim lights.
* Controlled specular highlights.
* Soft environmental reflections.

Do not use studio lighting as a replacement for natural outdoor sunlight in the racing world.
DYNAMIC SUNLIGHT:
Implement a configurable sun direction and intensity.
Support:

* Morning sunlight.
* Midday sunlight.
* Sunset.
* Golden hour.
* Overcast conditions.
* Nighttime.

Create realistic changes in shadows, ambient lighting, reflections and environmental color.
3. CASCADED SHADOW MAPS — NEAR AND FAR SHADOWS
Implement Cascaded Shadow Maps (CSM) for realistic directional sunlight.
Requirements:

* Multiple shadow cascades.
* High-resolution near-field shadows.
* Medium-resolution intermediate shadows.
* Lower-resolution distant shadows.
* Stable cascade transitions.
* Minimal shadow flickering.
* Appropriate shadow bias.
* Distance-based shadow quality.
* Efficient shadow updates.

Ensure realistic shadows from:

* Vehicle.
* Buildings.
* Trees.
* Foliage.
* Streetlights.
* Roadside objects.
* Terrain.

Pay special attention to tree shadows and vegetation shadows.
Avoid wasting shadow-map resolution on distant objects.
Ensure the vehicle receives believable moving sunlight shadows while driving.
4. LEAF TRANSLUCENCY AND REALISTIC FOLIAGE
Implement realistic foliage shading.
Leaves should not look like opaque plastic surfaces.
Add:

* Subsurface-style light transmission.
* Backlighting.
* Leaf translucency.
* Double-sided foliage shading.
* Natural color variation.
* Normal mapping.
* Wind-responsive movement.

When sunlight passes through leaves, their thin surfaces should glow subtly.
Create natural variation in leaf brightness and transmission.
Implement vertex-based or GPU-driven wind animation.
Leaves should move gently, with stronger movement during windy conditions.
Optimize foliage using instancing and LOD.
Do not use expensive individual real-time transparent materials for every leaf.
5. ADVANCED ROAD SURFACE MATERIALS
The road must look physically detailed rather than like a flat grey surface.
Create a layered road shader containing:

* Asphalt base texture.
* Fine aggregate detail.
* Normal mapping.
* Roughness variation.
* Height information.
* Bump mapping.
* Procedural cracks.
* Surface wear.
* Tire marks.
* Patches.
* Small potholes.
* Dust and dirt.
* Road-edge deterioration.
* Faded road markings.

PARALLAX OCCLUSION MAPPING:
Implement parallax occlusion mapping where appropriate.
Use it to create convincing surface-depth appearance in asphalt, cracks, road patches and other detailed surfaces.
Use proper tangent-space normal and height maps.
Control parallax intensity to avoid excessive distortion at grazing angles.
IMPORTANT:
POM and bump mapping create visual surface detail. They do not automatically create actual physical road bumps.
Where physical road irregularities are needed, integrate suitable geometry or collision-surface changes with the existing physics system without destabilizing the vehicle.
Ensure road markings remain readable and correctly aligned.
6. PROCEDURAL INSTANCE SCATTERING
Build an advanced scattering system for:

* Grass.
* Leaves.
* Flowers.
* Trees.
* Bushes.
* Rocks.
* Pebbles.
* Small plants.
* Roadside debris.

Use density maps, procedural distributions, terrain masks and controlled randomness.
Support:

* Density variation.
* Slope-based placement.
* Terrain-aware placement.
* Roadside exclusion zones.
* Object clustering.
* Natural spacing.
* Instance rotation.
* Instance scale variation.
* Color variation.

Use spatial chunks and LOD.
Avoid excessive overdraw from dense grass and foliage.
Make vegetation density configurable.
7. DYNAMIC WATER, REFRACTION AND RIPPLE SIMULATION
Implement realistic water for ponds, rivers, streams and other visible water surfaces.
WATER MATERIAL:

* Reflection.
* Refraction.
* Fresnel response.
* Depth-based color.
* Surface roughness.
* Subtle transparency.
* Animated waves.
* Environmental reflections.

WATER SIMULATION:
Implement a lightweight ripple simulation.
Requirements:

* Localized ripple generation.
* Expanding circular waves.
* Overlapping wave interaction.
* Animated normal distortion.
* Water surface displacement.
* Splash particles.
* Small interaction ripples.

When an appropriate object interacts with the water, generate ripples and splashes.
Avoid expensive full fluid simulation.
Use a GPU-friendly heightfield or shader-based wave simulation where practical.
Use screen-space refraction or an appropriate Three.js-compatible refraction approach.
8. DYNAMIC CAR REFLECTIONS AND MIRRORS
This is extremely important.
The vehicle paint, windshield, windows and side mirrors must reflect the actual surrounding environment.
The car must not look like it has a static reflection painted onto its body.
Implement dynamic environment reflections.
CAR BODY:

* Environment-dependent metallic reflections.
* Clearcoat reflections.
* Reflection roughness.
* Fresnel response.
* Dynamic reflection updates.

SIDE MIRRORS:
The left and right side mirrors must display the surrounding racing environment.
They should reflect the world behind and beside the vehicle.
Implement appropriate reflection cameras or render-target techniques.
Mirror requirements:

* Correct viewing orientation.
* Appropriate field of view.
* Rear and side environmental visibility.
* Correct perspective.
* Efficient update frequency.
* Resolution scaling based on performance.

Do not simply use a static environment texture as a fake mirror.
Optimize mirror rendering because additional scene rendering can be expensive.
For example, update mirror render targets at a controlled frequency instead of rendering them at full resolution every frame.
9. PARALLAX AND MATERIAL DEPTH
Implement parallax effects for appropriate surfaces.
Use:

* Parallax occlusion mapping.
* Height maps.
* Normal maps.
* Roughness maps.
* Detail maps.

Apply to:

* Asphalt.
* Concrete.
* Building facades.
* Stone surfaces.
* Rocks.
* Brick walls.
* Roadside structures.

Ensure correct texture coordinates, tangent spaces and viewing-angle behavior.
Do not apply expensive parallax mapping indiscriminately to every object.
10. PRACTICAL LIGHTS AND NIGHTTIME ILLUMINATION
Create a realistic nighttime lighting environment.
Include:

* Streetlights.
* House windows.
* Shop lighting.
* Building illumination.
* Vehicle headlights.
* Brake lights.
* Taillights.
* Roadside advertisements.
* Sign illumination.
* Distant city lights.

Use emissive materials for visible light sources.
Use carefully selected actual light sources for important nearby illumination.
Avoid creating thousands of expensive real-time point lights.
Use clustered or tiled lighting if supported by the chosen rendering architecture, otherwise use efficient light grouping, baked illumination and distance-based approximations.
Create realistic light falloff and avoid overexposed lighting.
11. VOLUMETRIC STEAM, FOG AND ATMOSPHERE
Implement environmental atmospheric effects.
Include:

* Roadside steam.
* Ground-level mist.
* Light fog.
* Distant atmospheric haze.
* Exhaust-like environmental particles.
* Smoke effects where appropriate.

Use particle systems and lightweight volumetric techniques.
Steam should have:

* Soft edges.
* Natural movement.
* Dissipation.
* Transparency.
* Subtle lighting interaction.

Avoid giant opaque white clouds.
Use distance and visibility controls to avoid unnecessary particle processing.
12. GOD RAYS AND SUN SHAFTS
Implement visible sunlight beams passing through the environment.
Requirements:

* Sun-facing volumetric light shafts.
* Light passing through trees.
* Atmospheric scattering.
* Subtle dust particles.
* Depth-aware occlusion.
* Dynamic intensity based on sun direction.

Sunbeams should become visible when sunlight passes through gaps in foliage or structures.
Use depth-aware screen-space techniques or lightweight volumetric approximations.
Do not display permanent artificial rays across the entire screen.
13. HEAT HAZE AND REFRACTION DISTORTION
Create heat distortion effects.
Apply them to appropriate hot surfaces and heat sources:

* Exhaust outlets.
* Flames.
* Hot road surfaces.
* Intense engine heat effects.

Implement a screen-space distortion shader.
The background behind the heat source should appear to shimmer and bend naturally.
Requirements:

* Animated distortion.
* Depth-aware masking.
* Adjustable intensity.
* Distance-based fading.
* Localized effect regions.
* No distortion across unrelated portions of the screen.

The distortion must remain subtle and believable.
14. DEPTH OF FIELD
Implement a camera-based depth-of-field system.
Requirements:

* Focus distance.
* Aperture control.
* Bokeh simulation where practical.
* Near-field blur.
* Far-field blur.
* Adjustable intensity.

Use different profiles:
GAMEPLAY:

* Minimal depth of field.
* Maintain driving visibility.
* Avoid blurring the road and important obstacles.

SHOWCASE / GARAGE:

* Cinematic depth of field.
* Stronger background separation.
* Attractive vehicle focus.

PHOTO MODE:

* User-adjustable focus and aperture.

Do not make the racing camera permanently blurry.
15. BLOOM AND CINEMATIC COLOR GRADING
Create a complete post-processing pipeline.
BLOOM:

* Subtle highlight bloom.
* Headlight bloom.
* Taillight bloom.
* Streetlight bloom.
* Emissive sign bloom.
* Controlled threshold.
* Adjustable intensity.
* High-quality blur.

COLOR GRADING:

* Filmic or ACES-compatible tone mapping where appropriate.
* Exposure control.
* Contrast.
* Saturation.
* White balance.
* Shadow tint.
* Highlight tint.
* Color temperature.
* Subtle cinematic look.

Create visual profiles for:

* Daylight.
* Golden hour.
* Sunset.
* Night.
* Overcast.
* Garage/showcase.

Avoid excessive bloom, oversaturation, crushed shadows and unrealistic orange-teal filters.
16. PER-OBJECT MOTION BLUR
Implement selective motion blur for appropriate fast-moving objects.
Examples:

* Fast-moving vehicle wheels.
* Vehicle body at high speed.
* Passing environmental objects.
* Particles.
* Fast-moving scenery.

Use object velocity or previous/current transforms to calculate motion vectors.
Implement an appropriate velocity-buffer or object-specific blur approach.
Preserve the sharpness of important gameplay elements.
Avoid applying excessive full-screen blur.
Ensure motion blur does not interfere with driving visibility or cause ghosting.
17. DYNAMIC REFLECTIONS AND ENVIRONMENT CONSISTENCY
All rendering effects should work together.
Examples:

* The car reflects nearby buildings.
* Mirrors show the actual environment behind the car.
* Trees cast shadows on the road.
* Sunlight passes through leaves.
* Wet surfaces reflect practical lights.
* Water reflects nearby structures.
* Streetlights illuminate nearby road surfaces.
* The car paint changes appearance naturally as lighting and viewing angle change.

Avoid implementing effects as unrelated visual tricks.
The world must behave as one coherent rendered environment.
18. PERFORMANCE ARCHITECTURE
This game is a racing game. Performance is mandatory.
Target a stable 60 FPS on a reasonably capable desktop GPU.
Use:

* Instanced rendering.
* Geometry and material sharing.
* Spatial chunking.
* Frustum culling.
* LOD.
* Selective shadow casting.
* Shadow cascade optimization.
* Reflection update throttling.
* Render-target reuse.
* GPU-based particles.
* Efficient shader compilation.
* Reduced overdraw.
* Texture compression.
* Resource caching.

Create scalable quality settings:
LOW:

* Simplified shadows.
* Reduced vegetation.
* Disabled expensive volumetrics.
* Lower reflection resolution.
* Minimal post-processing.

MEDIUM:

* Standard shadows.
* Moderate scattering.
* Basic reflections.
* Bloom.
* Limited atmospheric effects.

HIGH:

* Better cascaded shadows.
* Detailed reflections.
* Dense vegetation.
* Water effects.
* Enhanced post-processing.

ULTRA:

* Highest practical shadow quality.
* High-quality dynamic reflections.
* Volumetric effects.
* Enhanced foliage.
* Selective motion blur.
* High-quality water and atmosphere.

Do not activate every expensive effect simultaneously without performance controls.
19. RENDERING PIPELINE AND PROJECT INTEGRATION
Before coding:

1. Inspect the existing Three.js renderer.
2. Inspect the scene graph.
3. Inspect camera systems.
4. Inspect lighting architecture.
5. Inspect material creation.
6. Inspect post-processing.
7. Inspect the procedural environment generator.
8. Inspect vehicle rendering and physics separation.
9. Inspect existing dependencies.
10. Identify compatibility limitations in the current Three.js version.

Create modular systems rather than one enormous rendering file.
Keep the existing 240 Hz physics simulation completely separate from visual rendering.
Do not break:

* Vehicle physics.
* Steering.
* Braking.
* Suspension.
* Track collision.
* Racing controls.
* Existing cameras.
* Existing gameplay.

Use existing dependencies where possible.
Do not unnecessarily upgrade Three.js or replace the rendering engine.
If a requested feature requires an additional dependency, verify compatibility before adding it.
20. IMPLEMENTATION PRIORITY
Implement in this order:

1. Complete environment asset scattering, including leaves, grass, houses, trees and rocks.
2. Realistic road and terrain materials.
3. Dynamic sunlight and cascaded shadows.
4. Foliage translucency and wind.
5. Automotive paint and dynamic environment reflections.
6. Functional car side mirrors.
7. Practical lights and nighttime lighting.
8. Water reflections, refraction and ripples.
9. Bloom and color grading.
10. Depth of field.
11. Steam and volumetric effects.
12. God rays.
13. Heat haze.
14. Selective per-object motion blur.

Finish and test each subsystem before moving to the next.
21. FINAL QUALITY ASSURANCE
Actually launch the game and inspect the rendered result.
Verify:

* Grass is distributed naturally.
* Leaves and foliage respond to lighting.
* Houses and distant scenery are present.
* Trees cast realistic shadows.
* The road has visible surface detail.
* Asphalt cracks and imperfections are convincing.
* Water reflects and refracts its surroundings.
* Water ripples and splashes work.
* Car paint reflects the environment.
* Side mirrors show the actual surrounding world.
* Practical lights illuminate the environment.
* Steam and fog look natural.
* Sunbeams appear under appropriate conditions.
* Heat haze distorts the background locally.
* Bloom is controlled.
* Color grading preserves natural colors.
* Depth of field does not obstruct driving.
* Motion blur affects only appropriate objects.
* No obvious flickering, z-fighting, visual artifacts or memory leaks occur.

Measure actual frame time and GPU workload where possible.
Run the production build and fix all errors.
Do not claim an effect is implemented if it is only a static placeholder.
FINAL OBJECTIVE:
Transform Horizon Run into a visually sophisticated open-world racing game with a fully populated procedural environment, physically convincing lighting, advanced material shaders, dynamic reflections, realistic environmental effects, cinematic post-processing and high-performance rendering.
Every effect must be integrated into actual gameplay, not just a separate demo scene.
Visual fidelity, performance, consistency and preservation of existing gameplay are equally important.
````

## 4. Procedural open world

````text
TASK: BUILD A MASSIVE PROCEDURAL OPEN WORLD WITH ADVANCED RENDERING OPTIMIZATION AND ASSET MANAGEMENT
PROJECT: HORIZON RUN
REPOSITORY: https://github.com/ak17037/game
I want to implement a complete procedural world-generation and optimization system for Horizon Run, inspired by the world-building and rendering techniques of AAA open-world racing games such as Forza Horizon.
Use:

* Blender for 3D asset creation and optimization.
* Three.js for rendering and procedural environment generation.
* GPU instancing for repeated objects.
* Spatial chunking for world streaming.
* Texture atlases and trim sheets for material optimization.
* Procedural generation driven by a single world seed.

IMPORTANT: Inspect the actual project architecture before implementing anything.
This is an implementation task. Do not produce a disconnected demo or merely explain the techniques.
PHASE 1 — BUILD TUNNELS FIRST
Before implementing the other environment upgrades, create a complete procedural tunnel-generation system.
Generate realistic tunnels that integrate with the existing road and track geometry.
TUNNEL GEOMETRY:

* Curved tunnel entrances.
* Concrete tunnel walls.
* Arched or rectangular ceilings.
* Proper tunnel floors.
* Structural support sections.
* Reinforced concrete details.
* Tunnel portals.
* Drainage channels.
* Roadside emergency walkways.
* Ventilation structures.
* Maintenance access details.
* Emergency exits where appropriate.

TUNNEL LIGHTING:

* Repeating ceiling lights.
* Wall-mounted lights.
* Emergency lighting.
* Reflective road markings.
* Entrance and exit illumination.
* Realistic brightness transitions.

TUNNEL ENVIRONMENT:

* Natural darkness transition when entering.
* Gradual exposure adaptation.
* Tunnel reflections.
* Ambient occlusion.
* Appropriate fog and atmospheric effects.
* Light pools on the road.

GAMEPLAY INTEGRATION:

* Maintain continuous road geometry.
* Preserve collision boundaries.
* Preserve vehicle physics.
* Prevent camera clipping through walls.
* Ensure the player cannot drive through solid tunnel structures.
* Ensure tunnels work on curved and elevated road sections.

PERFORMANCE:

* Reuse tunnel segment geometry.
* Instance repeating lights and structural components.
* Use modular tunnel sections.
* Implement LOD and chunk-based loading.

Create different tunnel styles:

* Mountain tunnels.
* Urban underpasses.
* Long highway tunnels.
* Short road tunnels.

Tunnels must be actual drivable environments, not decorative objects.
PHASE 2 — FRUSTUM CULLING
Implement efficient camera-frustum visibility management.
The renderer should avoid processing objects outside the camera's visible region.
Apply visibility management to:

* Buildings.
* Trees.
* Grass.
* Rocks.
* Streetlights.
* Billboards.
* Roadside objects.
* Distant scenery.
* Environmental particles.

IMPORTANT:
Do not permanently delete objects behind the player.
Objects outside the view frustum should become temporarily invisible or inactive and return when visible again.
Use:

* Chunk-level frustum checks.
* Instance-level visibility where appropriate.
* Bounding boxes and spheres.
* Hierarchical spatial bounds.
* Distance-based visibility.

Avoid testing thousands of objects individually every frame when a chunk-level test can reject them.
Keep collision and physics systems independent from rendering visibility.
PHASE 3 — OCCLUSION CULLING
Implement occlusion-aware visibility.
Hide objects that are completely blocked by opaque geometry.
Examples:

* Buildings behind other buildings.
* Interior objects behind solid walls.
* Objects behind tunnel walls.
* Distant objects blocked by large terrain structures.

Use an appropriate combination of:

* Spatial visibility zones.
* Conservative occlusion tests.
* Hierarchical occlusion.
* Portal-based visibility for tunnels and enclosed spaces.
* Hardware occlusion queries only where supported and worthwhile.

Avoid hiding partially visible objects.
Prevent flickering and visibility popping.
Do not confuse occlusion culling with frustum culling.
PHASE 4 — STREET DRAW-CALL BATCHING
Optimize the entire street rendering architecture.
Group compatible geometry by:

* Material.
* Geometry type.
* Spatial chunk.
* Render layer.
* LOD level.

Use:

* InstancedMesh.
* Batched meshes.
* Shared geometry.
* Shared materials.
* Static geometry merging where appropriate.

Create efficient batches for:

* Roadside barriers.
* Curbs.
* Sidewalks.
* Road markings.
* Fences.
* Streetlights.
* Repeated building elements.
* Small street decorations.

The goal is to reduce draw calls dramatically.
IMPORTANT:
Do not merge the entire world into one massive mesh.
Keep chunks independently cullable and unloadable.
Do not destroy material variation, object visibility or shadow behavior simply to reduce draw calls.
PHASE 5 — ADVANCED LOD SYSTEM
Create a multi-level LOD system for the entire world.
BUILDINGS:

* Near: complete detailed geometry.
* Medium: simplified geometry.
* Far: low-poly buildings.
* Very far: skyline representations.

TREES:

* Near: detailed branches and foliage.
* Medium: simplified foliage.
* Far: reduced geometry.
* Very far: billboard imposters.

GRASS:

* Near: detailed instanced grass.
* Medium: reduced grass density.
* Far: grass clusters or terrain textures.
* Very far: baked ground coloration.

ROCKS:

* Near: detailed geometry.
* Medium: simplified mesh.
* Far: low-poly silhouette.

VEHICLES:

* Near: detailed 3D car models.
* Medium: simplified vehicle models.
* Far: optimized low-poly vehicles.
* Very far: billboard vehicle imposters where appropriate.

ROAD AND TERRAIN STRIPS:

* Use detailed geometry near the player.
* Reduce tessellation and material complexity at distance.
* Preserve road continuity and surface silhouette.

LOD transitions must be smooth.
Avoid sudden geometry popping.
Use hysteresis to prevent rapid switching around LOD boundaries.
PHASE 6 — BILLBOARD IMPOSTERS AND CARDBOARD SKYLINE
Implement billboard imposters for distant objects.
SKYLINE:
Distant city buildings should not all use expensive full 3D geometry.
Create optimized skyline representations using:

* Billboard textures.
* Camera-facing building silhouettes.
* Imposter atlases.
* Multi-angle baked representations where needed.
* Layered distant building cards.

The distant skyline should look like a believable city rather than a collection of obvious flat rectangles.
Use actual 3D buildings when approaching the city.
Transition from skyline imposters to low-poly buildings and then detailed 3D geometry as the player approaches.
DISTANT VEHICLES:
Use billboard imposters for tiny distant traffic vehicles where their screen-space size makes full 3D geometry unnecessary.
Use appropriate orientation and perspective.
Never use billboard cars near the player where their flat appearance would be noticeable.
PHASE 7 — LIGHT BAKING
Implement baked lighting for static world elements.
Use Blender to bake appropriate lighting information for:

* Buildings.
* Static structures.
* Tunnel interiors.
* Static street furniture.
* Selected environmental assets.
* Static terrain details.

Bake:

* Ambient occlusion.
* Indirect lighting.
* Static shadow information where appropriate.
* Lightmaps.

Use optimized UV lightmap layouts.
IMPORTANT:
Do not bake lighting that must respond dynamically.
Keep these dynamic:

* Sun direction.
* Moving vehicle shadows.
* Headlights.
* Brake lights.
* Moving environmental lights.
* Dynamic reflections.

Combine baked lighting with dynamic lighting.
Avoid double-lighting artifacts.
PHASE 8 — OBJECT POOLING
Implement reusable object pools.
Do not repeatedly create and destroy short-lived objects.
Create pools for:

* Sparks.
* Dust particles.
* Smoke.
* Steam.
* Water splashes.
* Tire smoke.
* Debris.
* Collision effects.
* Small environmental effects.

SPARK SYSTEM:
Use a shared spark geometry and material.
Reuse the same underlying spark mesh or instanced particle geometry.
Each spark should have independent:

* Position.
* Velocity.
* Lifetime.
* Scale.
* Rotation.
* Opacity.

Use a reusable particle buffer or InstancedMesh.
When a spark expires, return its slot to the pool.
Do not allocate new geometries or materials for every spark.
Ensure the pool can grow within configurable limits and degrades gracefully when full.
PHASE 9 — GEOMETRY QUANTIZATION AND COMPRESSION
Optimize environmental asset memory consumption.
Implement appropriate geometry quantization and compression.
Use:

* Quantized vertex positions.
* Compressed normals.
* Compressed UV coordinates.
* Meshopt or Draco where appropriate.
* Efficient index buffers.
* Reduced vertex attributes.
* Optimized GLB export.

Preserve visual quality and silhouettes.
Prioritize:

* Trash cans.
* Roadside bins.
* Street furniture.
* Small decorative objects.
* Repeated props.
* Distant buildings.
* Environmental clutter.

Use appropriate geometry detail according to screen-space size.
Do not excessively quantize important car body geometry or near-camera assets.
Measure memory savings and rendering performance.
PHASE 10 — TRIM SHEETS AND TEXTURE ATLAS SYSTEM
Implement a professional trim-sheet workflow using Blender and optimized textures.
Create shared trim sheets for architectural and environmental materials.
A single texture sheet should contain reusable material regions such as:

* Concrete borders.
* Wall panels.
* Brick patterns.
* Metal strips.
* Window frames.
* Building trims.
* Roadside barriers.
* Curbs.
* Decorative architectural details.
* Concrete seams.
* Industrial metal panels.

Create reusable material atlases for:

* Buildings.
* Street infrastructure.
* Tunnel structures.
* Roadside objects.
* Environmental props.

Use proper UV mapping so many different objects can reuse the same texture sheet.
Use:

* Base color.
* Normal.
* Roughness.
* Ambient occlusion where appropriate.

Reduce material switching and draw calls.
Do not stretch one texture across an entire object without appropriate UV mapping.
PHASE 11 — TREE SHAKING AND WIND ANIMATION
Implement realistic wind animation for vegetation.
Trees should gently sway.
Branches should have controlled movement.
Leaves should respond to wind.
Grass should bend naturally.
Implement:

* Vertex-based wind deformation.
* Shader-based foliage animation.
* Different wind frequencies.
* Per-instance wind variation.
* Wind direction.
* Wind intensity.
* Gust variation.

Make trees respond to environmental conditions.
Avoid moving the entire tree rigidly like a rotating object.
Maintain stable roots and trunks.
Use efficient GPU-based animation instead of updating thousands of individual mesh vertices on the CPU.
PHASE 12 — PROCEDURAL CITY GENERATION FROM ONE NUMBER
This is a critical feature.
Implement a deterministic procedural city-generation system controlled by ONE numerical world seed.
Example:
WORLD_SEED = 17037
Changing this single number should generate a completely different but internally consistent city.
The same seed must always reproduce the same world.
Use a deterministic seeded random-number generator.
Generate:
CITY LAYOUT:

* Roads.
* Intersections.
* Blocks.
* Districts.
* Residential zones.
* Commercial zones.
* Industrial zones.
* Parks.
* Open spaces.
* City outskirts.

BUILDINGS:

* Different heights.
* Different footprints.
* Different architectural styles.
* Different roof structures.
* Different facades.
* Different building density.
* Different colors.

STREET DESIGN:

* Road widths.
* Sidewalk widths.
* Streetlight placement.
* Parking areas.
* Traffic signs.
* Roadside vegetation.

ENVIRONMENT:

* Tree distribution.
* Grass distribution.
* Rocks.
* Parks.
* Water features.
* Distant terrain.

CITY CHARACTER:
Generate different city personalities:

* Dense downtown.
* Suburban residential.
* Industrial district.
* Commercial district.
* Green residential areas.
* Highway outskirts.

Use multiple deterministic random streams derived from the world seed.
This ensures that changing tree density does not completely rearrange the city's road layout.
Expose one primary world seed in the configuration.
Changing the seed should regenerate the entire city.
Keep the generation reproducible across reloads.
Do not use Math.random() directly for world-generation decisions.
PHASE 13 — DEAD CODE ELIMINATION AND TREE SHAKING
Clean the project's rendering and asset architecture.
Perform proper JavaScript tree shaking and dead-code elimination.
Identify:

* Unused imports.
* Unused modules.
* Duplicate utilities.
* Dead rendering functions.
* Unused materials.
* Unused shader code.
* Unused assets.
* Redundant dependencies.
* Duplicate event listeners.
* Unnecessary per-frame calculations.

Use the existing build tool's production optimization capabilities.
Remove genuinely unused code safely.
Do not delete features just because they are not immediately visible.
Check imports, dynamic loading and runtime references before removing anything.
Preserve all existing game functionality.
PHASE 14 — PROCEDURAL AUDIO AND MATHEMATICAL MUSIC SYNTHESIS
Implement a procedural audio system for the racing game.
Generate original background music and sound textures using mathematical audio synthesis rather than relying entirely on pre-recorded tracks.
Use Web Audio API.
Implement:

* Oscillators.
* Frequency modulation.
* Additive synthesis.
* Subtractive synthesis.
* Envelopes.
* Filters.
* LFO modulation.
* Delay.
* Reverb.
* Stereo panning.
* Layered rhythmic patterns.

Create procedural music with:

* Bass.
* Percussion.
* Melodic sequences.
* Ambient pads.
* Rhythmic elements.

Use mathematically generated musical patterns based on:

* Frequency ratios.
* Musical scales.
* Tempo.
* Rhythm subdivisions.
* Harmonic progressions.
* Pseudorandom deterministic variation.

Generate original musical sequences rather than copying existing copyrighted songs.
GAMEPLAY AUDIO:
Also create procedural sound effects for:

* Engine layers.
* Tire friction.
* Gear changes.
* Wind.
* Road noise.
* Collision effects.
* Skidding.
* Sparks.
* Environmental ambience.

Use vehicle telemetry to control engine sound.
For example:

* Engine pitch responds to RPM.
* Engine intensity responds to throttle.
* Tire squeal responds to slip.
* Wind intensity responds to vehicle speed.

Avoid generating excessive audio nodes continuously.
Reuse audio nodes and manage their lifecycle.
Respect browser autoplay restrictions and initialize audio after user interaction.
Provide mute and volume controls.
PHASE 15 — WORLD STREAMING AND RESOURCE MANAGEMENT
Integrate everything with the existing spatial chunk system.
Each chunk should manage:

* Geometry.
* Instances.
* Textures.
* LOD.
* Visibility.
* Static lighting.
* Imposters.
* Object pools where appropriate.

Preload upcoming chunks.
Unload or deactivate distant chunks.
Dispose of resources only when they are no longer referenced.
Do not destroy shared geometry or materials still used by other chunks.
Avoid regeneration every frame.
PHASE 16 — PERFORMANCE TARGETS
Target stable 60 FPS on a reasonably capable desktop GPU.
Measure:

* Frame time.
* Draw calls.
* Triangle count.
* Visible instances.
* Active chunks.
* Memory consumption.
* Shadow rendering cost.
* Reflection rendering cost.
* Particle count.

Use scalable quality settings.
Do not achieve performance by making the world empty.
The goal is a dense, detailed world rendered efficiently.
PHASE 17 — PROJECT INTEGRATION AND TESTING
Inspect the actual codebase first.
Preserve:

* Existing vehicle physics.
* 240 Hz simulation.
* Steering.
* Braking.
* Suspension.
* Track collision.
* Race controls.
* Existing cameras.
* Existing gameplay.

Create modular implementations for each subsystem.
Use Blender scripts for automated asset processing where appropriate.
Run the build and fix errors.
Test:

* Tunnel driving.
* City generation with multiple seeds.
* Chunk streaming.
* Frustum culling.
* Occlusion visibility.
* LOD transitions.
* Billboard transitions.
* Object pooling.
* Material batching.
* Audio generation.
* Memory management.

Do not claim a feature works without testing it.
FINAL EXPECTED RESULT
Horizon Run should have:

1. Fully drivable procedural tunnels.
2. Dense procedural cities generated from one seed.
3. Buildings, trees, grass, rocks and roadside objects.
4. Efficient frustum and occlusion culling.
5. Low draw-call street rendering.
6. Multi-level LOD across the entire world.
7. Distant skyline and vehicle imposters.
8. Baked static environmental lighting.
9. Reusable particle and spark pools.
10. Quantized and compressed assets.
11. Shared trim sheets and texture atlases.
12. GPU-driven tree and foliage movement.
13. Procedural mathematical music and gameplay audio.
14. Continuous world streaming.
15. Stable performance without sacrificing environmental density.

IMPLEMENT EVERYTHING INSIDE THE EXISTING GAME.
Do not replace working systems unnecessarily.
Do not create superficial placeholders.
Prioritize actual functionality, visual quality, reproducibility and performance.

then commit an push
````

## After that

> Fix rain glare

> why the graphics and texture and surface of car and backgorund is soo blury and pixel cut didn't i say it you do better fix this properly

> push it live and also made a claude rule guide md file of all the commands i give you in this chat specially last 6-7 hours which make it releastic game(not properly) and other also

## 29 December 2026: steering, city map, new pages

> there are some problems in free roam there still glitches of side and moving cars also who the hell said you to turn the main user car fully computerizally i said just make it naturally by user so said user feel they turn it not fuly by computer take reference from gta 5 and 6 then change the map also make it show the whole city not only roads or lane and also user can see it when click on it then also redesign the all whole panel and pages fully this looks soo ai generated take reference ui ux pro max repo or anything else

> Also release it for dowload
