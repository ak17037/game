// Writes the car dimensions the Blender build script needs (tools/cars/specs.json),
// so every model lines up with the physics: wheel positions, sizes and body size.
import { writeFileSync } from 'node:fs';
import { CARS } from '../../src/core/data.js';

const specs = CARS.map((c) => ({
  id: c.id, name: c.name, style: c.style, number: c.number,
  wheelbase: c.wheelbase, frontWeight: c.frontWeight, trackF: c.trackF, trackR: c.trackR,
  wheelRadius: c.wheelRadius, cgHeight: c.cgHeight, dims: c.dims,
  engine: c.engine.type, cylinders: c.engine.cylinders || 0, color: c.color, accent: c.accent,
}));
writeFileSync(new URL('./specs.json', import.meta.url), JSON.stringify(specs, null, 2));
console.log('wrote', specs.length, 'car specs');
