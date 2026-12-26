// Tunable budgets for the procedural scenery. Everything that trades detail
// for speed lives here; nothing else in the scenery code hard-codes a distance.

// distance: how far chunks are generated and drawn (m).
// density:  share of the optional items kept (trees, bushes, street furniture).
// lod0/lod1: full-detail and simplified ranges for a building (m). Smaller
//            things use a fraction of these, see KINDS.
// grass:    radius of the tufts around the camera (m), 0 = none.
export const SCENERY_PRESETS = {
  low:    { distance: 380,  density: 0.6,  lod0: 42,  lod1: 140, grass: 0,  atlas: 1024, sway: false },
  medium: { distance: 620,  density: 0.95, lod0: 75,  lod1: 230, grass: 44, atlas: 2048, sway: true },
  high:   { distance: 850,  density: 1.1,  lod0: 120, lod1: 340, grass: 60, atlas: 2048, sway: true },
  ultra:  { distance: 1100, density: 1.3,  lod0: 170, lod1: 480, grass: 80, atlas: 2048, sway: true },
};

// cards: where pictures replace geometry, as a share of the scenery distance; town: how far the
// town's buildings are shown as pictures beyond the loaded chunks (m); skyline: towers past that
export const CARDS = { low: { from: 0.55, town: 1000, skyline: 90 }, medium: { from: 0.55, town: 1700, skyline: 220 }, high: { from: 0.62, town: 2400, skyline: 380 }, ultra: { from: 0.66, town: 3000, skyline: 560 } };

export const DENSITY = { low: 0.6, normal: 1, high: 1.35 };
export const DISTANCE = { near: 0.65, normal: 1, far: 1.4 };

export const CHUNK = 96;        // edge of a scenery chunk (m)
export const GRASS_CHUNK = 24;  // edge of a grass tile (m)
export const EXPAND_BUDGET_MS = 1.2; // time a frame may spend generating chunks

// Per category: share of the LOD ranges, and draw distance as a share of the
// configured distance (min in metres so near props never vanish in plain view).
export const KINDS = {
  building:  { lod: 1,    far: 1,    min: 300 },
  tree:      { lod: 0.8,  far: 1,    min: 260 },
  bush:      { lod: 0.5,  far: 0.32, min: 90 },
  grass:     { lod: 1,    far: 1,    min: 0 },
  lamp:      { lod: 0.8,  far: 0.6,  min: 180 },
  pole:      { lod: 0.8,  far: 0.55, min: 180 },
  cable:     { lod: 1,    far: 0.3,  min: 110 },
  fence:     { lod: 0.7,  far: 0.34, min: 100 },
  rock:      { lod: 0.4,  far: 0.34, min: 110 },
  litter:    { lod: 0.3,  far: 1,    min: 0 },
  prop:      { lod: 0.6,  far: 0.22, min: 75 },
  sign:      { lod: 0.8,  far: 0.3,  min: 110 },
  car:       { lod: 0.7,  far: 0.42, min: 130 },
  billboard: { lod: 1,    far: 0.9,  min: 300 },
  slab:      { lod: 1,    far: 0.42, min: 130 },
};

// Turn the player's settings and the resolved graphics preset into one budget.
export function sceneryBudget(quality, settings = {}) {
  const p = SCENERY_PRESETS[quality] || SCENERY_PRESETS.medium;
  const dk = DENSITY[settings.sceneryDensity] ?? 1, rk = DISTANCE[settings.sceneryDistance] ?? 1;
  return {
    ...p,
    density: Math.min(1.6, p.density * dk),
    distance: Math.round(p.distance * rk),
    lod0: p.lod0 * Math.sqrt(rk), lod1: p.lod1 * Math.sqrt(rk),
    quality, cards: CARDS[quality] || CARDS.medium,
  };
}
