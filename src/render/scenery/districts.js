// What each kind of district is made of. Weights pick between building tags or
// ids; everything else describes how the street in front of it is dressed.
//
// street:  'service' = a road with two pavements, 'prom' = pavement only,
//          'none' = verge, fence and trees
// gap / setback: space between and in front of buildings (m, [min, max])
// rows:    how many rows of buildings stand behind each other
const Z = (o) => ({ street: 'prom', gap: [1, 3], setback: [0.5, 2], rows: 2, lamp: 'lampModern', tree: 'street', treeEvery: 13, parked: 0.35, poles: false, yard: 'paved', fence: null, props: ['bin', 'bench', 'hydrant'], ...o });

export const DISTRICTS = {
  coast: {
    villas:      Z({ lots: [['villa', 5], ['house', 1.5]], street: 'service', gap: [4, 8], setback: [4, 8], rows: 3, yard: 'garden', fence: ['plasterWall', 'hedge', 'railing'], tree: 'palm', treeEvery: 14, parked: 0.3, lamp: 'lampTwin' }),
    residential: Z({ lots: [['house', 6], ['row', 1.2]], street: 'service', gap: [3, 6], setback: [3.5, 6], rows: 3, yard: 'garden', fence: ['picket', 'hedge', 'stoneWall', 'plasterWall'], poles: true, parked: 0.5, treeEvery: 16 }),
    terrace:     Z({ lots: [['row', 6], ['shop', 0.6]], street: 'service', gap: [0, 0.4], setback: [1.2, 1.8], rows: 2, yard: 'garden', fence: ['railing', 'picket'], poles: true, parked: 0.65, treeEvery: 18 }),
    seafront:    Z({ lots: [['apartment', 5], ['mixed', 2], ['restaurant', 1.2]], street: 'service', gap: [3, 7], setback: [2, 5], rows: 2, tree: 'palm', treeEvery: 11, parked: 0.55, lamp: 'lampTwin', props: ['bench', 'planter', 'bin', 'flag', 'cafeSet'] }),
    highstreet:  Z({ lots: [['shop', 6], ['mixed', 1.5], ['restaurant', 1.6]], gap: [0, 1], setback: [0.4, 1], rows: 2, back: 'residential', tree: 'street', treeEvery: 15, lamp: 'lampClassic', props: ['planter', 'cafeSet', 'bin', 'bench', 'bollard', 'mailbox'] }),
    retail:      Z({ lots: [['commercial', 4], ['shop', 1.5], ['office', 1]], street: 'service', gap: [4, 9], setback: [6, 12], rows: 1, back: 'residential', yard: 'parking', parked: 0.4 }),
    fuel:        Z({ first: 'petrol', lots: [['shop', 3], ['restaurant', 2], ['row', 1]], gap: [2, 5], setback: [1, 3], rows: 2, back: 'residential', poles: true }),
    industry:    Z({ lots: [['warehouse', 4], ['industrial', 1.4]], street: 'service', gap: [5, 10], setback: [4, 8], rows: 1, yard: 'works', fence: ['chain'], poles: true, tree: null, parked: 0.4, props: ['bollard', 'pallets', 'bin'] }),
    park:        Z({ lots: [], street: 'none', fence: ['hedge', 'railing', 'logRail'], rows: 0, open: 'park', lamp: 'lampClassic' }),
    wild:        Z({ lots: [], street: 'none', fence: ['logRail', 'guardrail', 'stoneWall'], rows: 0, open: 'wild', lamp: null }),
    carpark:     Z({ lots: [], rows: 0, open: 'carpark', street: 'prom' }),
  },
  forest: {
    village:     Z({ lots: [['house', 6], ['row', 2]], street: 'service', gap: [4, 8], setback: [3, 7], rows: 3, yard: 'garden', fence: ['picket', 'logRail', 'stoneWall', 'hedge'], poles: true, parked: 0.4, tree: 'garden', treeEvery: 19 }),
    lodges:      Z({ lots: [['villa', 4], ['house', 2], ['apartment', 1.2]], street: 'service', gap: [6, 12], setback: [5, 9], rows: 2, yard: 'garden', fence: ['logRail', 'stoneWall'], parked: 0.3, tree: 'garden', treeEvery: 21, lamp: 'lampClassic' }),
    centre:      Z({ lots: [['shop', 5], ['mixed', 1.6], ['restaurant', 2], ['row', 1.5]], gap: [0.4, 2], setback: [0.5, 1.6], rows: 2, back: 'village', tree: 'street', treeEvery: 17, lamp: 'lampClassic', props: ['planter', 'cafeSet', 'bin', 'bench', 'mailbox', 'flag'] }),
    fuel:        Z({ first: 'petrol', lots: [['shop', 2], ['restaurant', 2], ['house', 2]], gap: [3, 7], setback: [1, 3], rows: 2, back: 'village', poles: true, tree: 'garden', treeEvery: 22 }),
    sawmill:     Z({ lots: [['warehouse', 4], ['industrial', 1], ['farm', 1]], street: 'service', gap: [6, 12], setback: [5, 9], rows: 1, yard: 'works', fence: ['chain', 'boardFence'], poles: true, tree: null, parked: 0.35, props: ['pallets', 'bollard'] }),
    farm:        Z({ lots: [['farm', 3], ['house', 1.5]], street: 'none', gap: [14, 30], setback: [8, 16], rows: 1, yard: 'garden', fence: ['logRail'], poles: true, lamp: null }),
    wild:        Z({ lots: [], street: 'none', fence: ['logRail', 'guardrail', 'logRail'], rows: 0, open: 'wild', lamp: null }),
    carpark:     Z({ lots: [], rows: 0, open: 'carpark', street: 'prom', tree: 'garden', treeEvery: 20 }),
  },
  city: {
    downtown:    Z({ lots: [['tower', 5], ['office', 2], ['mixed', 1.5]], gap: [2.5, 5], setback: [2.5, 4], rows: 3, tree: 'street', treeEvery: 14, lamp: 'lampTwin', props: ['bollard', 'planter', 'bin', 'bench', 'flag'] }),
    highstreet:  Z({ lots: [['shop', 5], ['mixed', 3], ['restaurant', 1.5]], gap: [0, 0.6], setback: [0.4, 0.9], rows: 1, back: 'blocks', treeEvery: 16, props: ['planter', 'cafeSet', 'bin', 'mailbox', 'hydrant'] }),
    blocks:      Z({ lots: [['apartment', 5], ['mixed', 3], ['row', 1.5], ['office', 1]], gap: [1.5, 4], setback: [1.5, 3], rows: 3, treeEvery: 15, props: ['bin', 'hydrant', 'bench', 'mailbox'] }),
    retail:      Z({ lots: [['commercial', 5], ['shop', 2]], gap: [3, 6], setback: [2, 5], rows: 1, back: 'blocks', yard: 'parking' }),
    docks:       Z({ lots: [['warehouse', 5], ['industrial', 1.6]], gap: [4, 8], setback: [2, 5], rows: 2, yard: 'works', fence: ['chain'], poles: true, tree: null, props: ['bollard', 'pallets', 'bin'] }),
    houses:      Z({ lots: [['row', 5], ['house', 2], ['shop', 0.5]], street: 'service', gap: [0, 2.5], setback: [1.6, 3], rows: 2, yard: 'garden', fence: ['railing', 'picket', 'hedge'], poles: true, parked: 0.6, tree: 'garden', treeEvery: 17 }),
    gardens:     Z({ lots: [['house', 5], ['villa', 2.4]], street: 'service', gap: [4, 7], setback: [4, 7], rows: 2, yard: 'garden', fence: ['hedge', 'picket', 'stoneWall'], parked: 0.4, tree: 'garden', treeEvery: 12, lamp: 'lampClassic' }),
    outskirts:   Z({ lots: [['warehouse', 3], ['commercial', 2], ['petrol', 0.4], ['restaurant', 0.8]], gap: [8, 16], setback: [6, 12], rows: 1, yard: 'parking', poles: true, treeEvery: 24, parked: 0.2, props: ['bin', 'hydrant'] }),
    park:        Z({ lots: [], rows: 0, open: 'park', street: 'prom', treeEvery: 9, lamp: 'lampClassic', props: ['bench', 'bin'] }),
    fuel:        Z({ first: 'petrol', lots: [['shop', 3], ['restaurant', 1.5], ['mixed', 1]], gap: [1, 3], setback: [0.6, 1.4], rows: 2, back: 'blocks' }),
    plaza:       Z({ lots: [], rows: 0, open: 'park', fence: ['railing'], street: 'prom', treeEvery: 9, props: ['bench', 'planter', 'flag', 'bin'] }),
    carpark:     Z({ lots: [], rows: 0, open: 'carpark' }),
  },
};

// the running mix along the track
export const MIX = {
  coast: [['residential', 3], ['villas', 2.6], ['terrace', 1.5], ['seafront', 2.2], ['highstreet', 2.4], ['retail', 1], ['fuel', 0.9], ['industry', 0.6], ['park', 1], ['wild', 0.8], ['carpark', 0.6]],
  forest: [['village', 3], ['lodges', 2], ['centre', 1.7], ['fuel', 0.7], ['sawmill', 0.8], ['farm', 1], ['wild', 3], ['carpark', 0.5]],
  city: [['downtown', 3], ['highstreet', 2.4], ['blocks', 3], ['retail', 1.2], ['docks', 1.8], ['fuel', 0.6], ['plaza', 0.8], ['carpark', 0.6]],
};

const rgb = (h) => { const f = (v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return [f(h >> 16), f((h >> 8) & 255), f(h & 255)]; };
export const PAINT = {
  coast: [0xf0ece2, 0xf3e3c6, 0xe9d2b4, 0xe8c9b0, 0xdfe4e3, 0xf2efe8, 0xd9e2dc, 0xeccfa9, 0xe6b9a0, 0xf4e8d0, 0xcfdce4].map(rgb),
  forest: [0xf0e9da, 0xe6dcc6, 0xd9cdb8, 0xe9d9bd, 0xdad6cc, 0xcfc0a5, 0xe3c9a6].map(rgb),
  city: [0xd9d5cc, 0xc9c2b6, 0xbfb6aa, 0xd6cabb, 0xb9bcbd, 0xcbb8a4, 0xa9adb0, 0xc4a88f].map(rgb),
};
export const CARS = [0xe8eaeb, 0xb8bdc1, 0x5c6166, 0x1d2023, 0x8f1f1c, 0x1f3f6d, 0x2f5a47, 0xc9b48a, 0xd96f24, 0x3f7fa8, 0xf0f0ec, 0x74797d].map(rgb);
export const CONTAINERS = [0xa8402c, 0x2d5f86, 0x3b6b4c, 0xc98a2c, 0x7d7f82, 0x8a2f3b, 0xd8d5cc].map(rgb);
export const FABRIC = [0xd8462f, 0xf1ead8, 0x2d6f86, 0xe2a63a, 0x3c7a55].map(rgb);

// Four families of facade colours; a seed picks one, a district leans to one end of it.
const FAMILY = [null, [0xe9c7a6, 0xd99f78, 0xc9836a, 0xe8d8b8, 0xb9785e, 0xf0e2cc, 0xd8b48a, 0xc99a6a], [0xe6e8e8, 0xcdd4d8, 0xb4bec4, 0xdfe3df, 0x9fadb5, 0xeef0ee, 0xc4cbc8, 0x8c9aa3], [0xf0d9a8, 0xa9c4c9, 0xe5b7a4, 0xb9cba8, 0xeae0cf, 0xd3b6c4, 0xf3e7d2, 0x9db6c4]].map((l) => l && l.map(rgb));
export const facades = (theme, k) => FAMILY[k] || PAINT[theme];
