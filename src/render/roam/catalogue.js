// Which prototypes stand in the city of Free Roam: the ones from the Blender kit
// (tools/city/kit.py) beside a choice of the circuit scenery's own. At most 32
// buildings, which is what the sheet of far-away pictures holds.
import KIT from '../../../assets/city/kit.json';
import { buildingPrototypes } from '../scenery/buildings.js';
import { treePrototypes, plantPrototypes } from '../scenery/vegetation.js';
import { streetPrototypes } from '../scenery/street.js';
import { homePrototypes } from '../scenery/homes.js';

const OWN = new Set(['town1', 'town2', 'houseB', 'shopA', 'shopB', 'shopD', 'dinerA', 'aptA', 'aptB', 'officeA', 'towerA', 'towerB', 'towerC', 'storeA', 'whA', 'factory', 'fuelA', 'bbTwin', 'bbMono']);
const LEFT = new Set(['kitBlock', 'kitStore', 'kitFlats', 'kitTowerB']); // tower B is tower A cut shorter

// geo: name -> geometry from kit.glb, null while only sizes matter
export function catalogue(geo = null) {
  const kit = Object.entries(KIT).filter(([id]) => !LEFT.has(id)).map(([id, k]) => ({
    id, kind: k.kind, tags: k.tags, w: k.w, d: k.d, h: k.h, kit: true, far: k.kind === 'building' ? { shape: 'block', w: k.w, h: k.solid, d: k.d } : null,
    lods: geo ? [geo[`${id}_0`], geo[`${id}_1`] || geo[`${id}_0`]] : [],
  }));
  return [...buildingPrototypes('city').filter((p) => OWN.has(p.id)), ...kit, ...treePrototypes('city'), ...plantPrototypes('city'), ...streetPrototypes('city', { live: true }), ...homePrototypes()];
}
// what the plan and the worker need to know of them
export const sizes = (protos) => protos.map(({ id, kind, tags, w, d, h, kit, front, spread }) => ({ id, kind, tags: tags || [], w, d, h, kit: !!kit, front: front || 0, spread: spread || 0 }));
