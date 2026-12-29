// Which prototypes stand in the city of Free Roam: the circuit scenery's buildings, plants and
// street furniture, and the small things of the first Blender kit (tools/city/kit.py). Its houses
// were photographs too small to stand beside a street; they are left out. At most 32 buildings,
// which is what the sheet of far-away pictures holds.
import KIT from '../../../assets/city/kit.json';
import { buildingPrototypes } from '../scenery/buildings.js';
import { treePrototypes, plantPrototypes } from '../scenery/vegetation.js';
import { streetPrototypes } from '../scenery/street.js';
import { homePrototypes } from '../scenery/homes.js';
import { naturePrototypes } from '../scenery/nature.js';

const OWN = new Set(['town1', 'town2', 'houseB', 'shopA', 'shopB', 'shopD', 'dinerA', 'aptA', 'aptB', 'aptC', 'officeA', 'towerA', 'towerB', 'towerC', 'towerD', 'storeA', 'storeB', 'whA', 'whB', 'factory', 'fuelA', 'shopC', 'dinerB', 'houseA', 'houseE', 'bbTwin', 'bbMono']);
// what else a building may serve as here: shops below flats, offices in a slim tower
const ALSO = { aptA: ['mixed'], shopB: ['mixed'], aptC: ['mixed'], towerD: ['office'], officeA: ['mixed'] };
const WILD = new Set(['reeds', 'tallGrass', 'leafLitter', 'groundCover', 'pebbles']);

// geo: name -> geometry from kit.glb, null while only sizes matter
export function catalogue(geo = null) {
  const kit = Object.entries(KIT).filter(([, k]) => k.kind !== 'building').map(([id, k]) => ({
    id, kind: k.kind, tags: k.tags, w: k.w, d: k.d, h: k.h, kit: true, far: null,
    lods: geo ? [geo[`${id}_0`], geo[`${id}_1`] || geo[`${id}_0`]] : [],
  }));
  return [...buildingPrototypes('city').filter((p) => OWN.has(p.id)).map((p) => (ALSO[p.id] ? { ...p, tags: [...p.tags, ...ALSO[p.id]] } : p)), ...kit, ...treePrototypes('city'), ...plantPrototypes('city'), ...streetPrototypes('city', { live: true }), ...homePrototypes(), ...naturePrototypes('city').filter((p) => WILD.has(p.id))];
}
// what the plan and the worker need to know of them
export const sizes = (protos) => protos.map(({ id, kind, tags, w, d, h, kit, front, spread }) => ({ id, kind, tags: tags || [], w, d, h, kit: !!kit, front: front || 0, spread: spread || 0 }));
