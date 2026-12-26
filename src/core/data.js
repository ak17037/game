// Static game data: cars, tyre compounds, circuits and default settings.
// All units SI unless noted (m, kg, N, Nm, rad, s).

import { cityCircuit } from './cityTrack.js';
import { WORLD_SEED, cityName, cityCharacter, cleanSeed } from './seed.js';

export const G = 9.81;
export const AIR_DENSITY = 1.225;

// ---------------------------------------------------------------------------
// Cars
// ---------------------------------------------------------------------------
// aero: cd0 = base drag area (m^2), clF0/clR0 = base lift-coefficient areas
// (negative lift = downforce, stored positive), kF/kR = ClA per wing click,
// kdF/kdR = CdA per wing click, floor = ground-effect ClA at optimum height.
// susp: unsprung mass per corner (kg), roll-centre heights (m), anti-dive and
// anti-squat fractions, camber gain (share of body roll the linkage cancels),
// bump-stop gap and droop travel (m).
export const CARS = [
  {
    id: 'apex', name: 'APEX R', class: 'GT3', style: 'gt', number: 7,
    tagline: 'Mid-engine GT racer. Balanced, communicative, built for long stints.',
    drivetrain: 'RWD', layout: 'Mid-engine', powerKw: 405,
    mass: 1290, cgHeight: 0.43, wheelbase: 2.63, trackF: 1.67, trackR: 1.63, frontWeight: 0.45, yawRadius: 1.18,
    wheelRadius: 0.335, wheelInertia: 1.5, gripScale: 1.0,
    engine: {
      type: 'ice', cylinders: 8, idle: 1200, redline: 8600, limiter: 8900, inertia: 0.20, brake: 55,
      torque: [[1000, 330], [2500, 420], [4000, 505], [5500, 560], [6800, 575], [7800, 548], [8900, 470]],
      fuelRate: 0.046,
    },
    gears: [3.10, 2.30, 1.82, 1.49, 1.25, 1.07], finalDrive: 3.60, shiftTime: 0.075, efficiency: 0.9,
    aero: { cd0: 0.80, clF0: 0.55, clR0: 0.55, kF: 0.085, kR: 0.11, kdF: 0.006, kdR: 0.016, floor: 0.55, hOpt: 0.055, drsDrag: 0.10 },
    brakeTorque: 13200, brakeBias: 0.57, fuelCapacity: 110, fuelDefault: 45,
    springs: [120, 130],
    susp: { unsprung: 42, rcF: 0.05, rcR: 0.06, antiDive: 0.25, antiSquat: 0.3, camberGain: 0.55, bumpTravel: 0.045, droop: 0.07 },
    dims: { length: 4.62, width: 2.02, height: 1.19 },
    color: '#e8ecef', accent: '#ff3b2f',
  },
  {
    id: 'proto', name: 'PROTO LM', class: 'LMP', style: 'proto', number: 11,
    tagline: 'Closed-cockpit prototype. Huge downforce, ruthless on the brakes.',
    drivetrain: 'RWD', layout: 'Mid-engine', powerKw: 500,
    mass: 960, cgHeight: 0.33, wheelbase: 3.01, trackF: 1.62, trackR: 1.58, frontWeight: 0.44, yawRadius: 1.25,
    wheelRadius: 0.34, wheelInertia: 1.3, gripScale: 1.04,
    engine: {
      type: 'ice', cylinders: 6, idle: 2000, redline: 9600, limiter: 9800, inertia: 0.14, brake: 50,
      torque: [[2000, 360], [4000, 470], [5500, 540], [7000, 560], [8500, 540], [9800, 470]],
      fuelRate: 0.05,
    },
    gears: [2.95, 2.25, 1.82, 1.53, 1.32, 1.16, 1.04], finalDrive: 3.55, shiftTime: 0.04, efficiency: 0.92,
    aero: { cd0: 0.82, clF0: 1.15, clR0: 1.05, kF: 0.13, kR: 0.16, kdF: 0.008, kdR: 0.02, floor: 1.45, hOpt: 0.045, drsDrag: 0.12 },
    brakeTorque: 12500, brakeBias: 0.56, fuelCapacity: 75, fuelDefault: 35,
    springs: [170, 180],
    susp: { unsprung: 36, rcF: 0.03, rcR: 0.045, antiDive: 0.3, antiSquat: 0.35, camberGain: 0.65, bumpTravel: 0.035, droop: 0.06 },
    dims: { length: 4.75, width: 1.98, height: 1.05 },
    color: '#121417', accent: '#2ee6c5',
  },
  {
    id: 'nightfall', name: 'NIGHTFALL V12', class: 'HYPER', style: 'super', number: 12,
    tagline: 'Road-legal hypercar. Low drag, enormous top end, handles with respect.',
    drivetrain: 'RWD', layout: 'Mid-engine V12', powerKw: 560,
    mass: 1495, cgHeight: 0.46, wheelbase: 2.70, trackF: 1.70, trackR: 1.66, frontWeight: 0.42, yawRadius: 1.25,
    wheelRadius: 0.345, wheelInertia: 1.7, gripScale: 0.93,
    engine: {
      type: 'ice', cylinders: 12, idle: 1000, redline: 8900, limiter: 9200, inertia: 0.26, brake: 60,
      torque: [[1000, 420], [2500, 560], [4000, 650], [5500, 700], [7000, 690], [8200, 640], [9200, 560]],
      fuelRate: 0.06,
    },
    gears: [3.30, 2.40, 1.86, 1.50, 1.24, 1.04, 0.88], finalDrive: 3.35, shiftTime: 0.09, efficiency: 0.88,
    aero: { cd0: 0.70, clF0: 0.30, clR0: 0.35, kF: 0.05, kR: 0.08, kdF: 0.004, kdR: 0.012, floor: 0.35, hOpt: 0.07, drsDrag: 0.06 },
    brakeTorque: 13000, brakeBias: 0.6, fuelCapacity: 90, fuelDefault: 45,
    springs: [95, 105],
    susp: { unsprung: 45, rcF: 0.06, rcR: 0.075, antiDive: 0.2, antiSquat: 0.25, camberGain: 0.5, bumpTravel: 0.055, droop: 0.08 },
    dims: { length: 4.70, width: 2.04, height: 1.14 },
    color: '#6a2bd6', accent: '#ffb020',
  },
  {
    id: 'rally', name: 'RALLY XR', class: 'TCR', style: 'rally', number: 33,
    tagline: 'All-wheel-drive hot hatch. Short gears, forgiving, loves kerbs.',
    drivetrain: 'AWD', layout: 'Front-engine', powerKw: 290, awdFront: 0.42,
    mass: 1230, cgHeight: 0.5, wheelbase: 2.58, trackF: 1.60, trackR: 1.58, frontWeight: 0.58, yawRadius: 1.12,
    wheelRadius: 0.33, wheelInertia: 1.3, gripScale: 0.97,
    engine: {
      type: 'ice', cylinders: 4, idle: 1000, redline: 7400, limiter: 7600, inertia: 0.17, brake: 40,
      torque: [[1000, 260], [2200, 420], [3500, 470], [5000, 470], [6200, 430], [7600, 360]],
      fuelRate: 0.035,
    },
    gears: [3.40, 2.42, 1.85, 1.48, 1.20, 1.0], finalDrive: 4.1, shiftTime: 0.07, efficiency: 0.86,
    aero: { cd0: 0.74, clF0: 0.35, clR0: 0.40, kF: 0.05, kR: 0.08, kdF: 0.004, kdR: 0.012, floor: 0.25, hOpt: 0.08, drsDrag: 0.07 },
    brakeTorque: 10500, brakeBias: 0.64, fuelCapacity: 70, fuelDefault: 35,
    springs: [80, 70],
    susp: { unsprung: 40, rcF: 0.09, rcR: 0.1, antiDive: 0.15, antiSquat: 0.15, camberGain: 0.35, bumpTravel: 0.07, droop: 0.1 },
    dims: { length: 4.30, width: 1.90, height: 1.40 },
    color: '#ff6a1a', accent: '#111418',
  },
  {
    id: 'volt', name: 'VOLT GT-E', class: 'E-GT', style: 'ev', number: 1,
    tagline: 'Twin-motor electric grand tourer. Instant torque, heavy, single speed.',
    drivetrain: 'AWD', layout: 'Twin motor', powerKw: 520, awdFront: 0.4,
    mass: 1840, cgHeight: 0.40, wheelbase: 2.90, trackF: 1.68, trackR: 1.66, frontWeight: 0.49, yawRadius: 1.32,
    wheelRadius: 0.345, wheelInertia: 1.8, gripScale: 0.95,
    engine: {
      type: 'ev', idle: 0, redline: 16000, limiter: 16500, inertia: 0.08, brake: 45, maxTorque: 1050,
      fuelRate: 0,
    },
    gears: [1], finalDrive: 8.6, shiftTime: 0, efficiency: 0.94,
    aero: { cd0: 0.64, clF0: 0.25, clR0: 0.30, kF: 0.045, kR: 0.07, kdF: 0.004, kdR: 0.011, floor: 0.3, hOpt: 0.07, drsDrag: 0.05 },
    brakeTorque: 14500, brakeBias: 0.6, fuelCapacity: 0, fuelDefault: 0,
    springs: [110, 115],
    susp: { unsprung: 48, rcF: 0.06, rcR: 0.07, antiDive: 0.2, antiSquat: 0.25, camberGain: 0.5, bumpTravel: 0.05, droop: 0.08 },
    dims: { length: 4.95, width: 2.0, height: 1.28 },
    color: '#1fb7c7', accent: '#e8ecef',
  },
  {
    id: 'formula', name: 'VORTEX FR', class: 'FORMULA', style: 'formula', number: 4,
    tagline: 'Open-wheel single-seater. Featherweight, savage downforce, punishes every mistake.',
    drivetrain: 'RWD', layout: 'Mid-engine V6 hybrid', powerKw: 740,
    mass: 800, cgHeight: 0.28, wheelbase: 3.6, trackF: 1.6, trackR: 1.55, frontWeight: 0.45, yawRadius: 1.3,
    wheelRadius: 0.36, wheelInertia: 1.2, gripScale: 1.1,
    engine: {
      type: 'ice', cylinders: 6, idle: 4000, redline: 12000, limiter: 12500, inertia: 0.08, brake: 45,
      torque: [[4000, 430], [6000, 540], [8000, 620], [10000, 630], [11500, 600], [12500, 540]],
      fuelRate: 0.05,
    },
    gears: [3.0, 2.35, 1.95, 1.66, 1.45, 1.29, 1.16, 1.05], finalDrive: 4.55, shiftTime: 0.03, efficiency: 0.93,
    aero: { cd0: 0.95, clF0: 1.4, clR0: 1.3, kF: 0.15, kR: 0.17, kdF: 0.009, kdR: 0.022, floor: 1.9, hOpt: 0.04, drsDrag: 0.16 },
    brakeTorque: 10500, brakeBias: 0.56, fuelCapacity: 100, fuelDefault: 40,
    springs: [200, 190],
    susp: { unsprung: 30, rcF: 0.04, rcR: 0.06, antiDive: 0.35, antiSquat: 0.4, camberGain: 0.7, bumpTravel: 0.03, droop: 0.05 },
    dims: { length: 5.5, width: 2.0, height: 0.97 },
    color: '#0d1b2a', accent: '#ffcf3a',
  },
];

export const carById = (id) => CARS.find((c) => c.id === id) || CARS[0];

// ---------------------------------------------------------------------------
// Tyre compounds
// ---------------------------------------------------------------------------
export const COMPOUNDS = {
  soft:   { id: 'soft',   name: 'Soft',   color: '#ff3b3b', mu: 1.78, wetMu: 0.82, tOpt: 92,  window: 14, wear: 1.7, heat: 1.15 },
  medium: { id: 'medium', name: 'Medium', color: '#ffd23f', mu: 1.70, wetMu: 0.80, tOpt: 98,  window: 16, wear: 1.0, heat: 1.0 },
  hard:   { id: 'hard',   name: 'Hard',   color: '#f2f2f2', mu: 1.62, wetMu: 0.76, tOpt: 106, window: 18, wear: 0.6, heat: 0.88 },
  wet:    { id: 'wet',    name: 'Wet',    color: '#3aa0ff', mu: 1.42, wetMu: 1.36, tOpt: 62,  window: 16, wear: 2.4, heat: 1.25 },
};

// Surface grip multiplier, rolling resistance coefficient, speed-dependent
// drag (per m/s: grass and gravel get pushed aside, so they slow a fast car
// harder than a slow one, steadily rather than in jolts) and visual noise.
export const SURFACES = {
  asphalt: { mu: 1.0,  crr: 0.013, drag: 0,      bump: 0 },
  kerb:    { mu: 0.9,  crr: 0.018, drag: 0,      bump: 1 },
  runoff:  { mu: 0.94, crr: 0.016, drag: 0,      bump: 0 },
  grass:   { mu: 0.58, crr: 0.045, drag: 0.0034, bump: 0.35 },
  gravel:  { mu: 0.48, crr: 0.16,  drag: 0.016,  bump: 0.7 },
};

// ---------------------------------------------------------------------------
// Circuits. Control points are [x, z, elevation]; corners() rounds polygons
// into street-circuit style 90° bends.
// ---------------------------------------------------------------------------
function corners(poly) {
  const out = [];
  const n = poly.length;
  for (let i = 0; i < n; i++) {
    const p = poly[(i - 1 + n) % n], c = poly[i], q = poly[(i + 1) % n];
    const r = c[3] || 25;
    const d1 = norm2(c[0] - p[0], c[1] - p[1]);
    const d2 = norm2(q[0] - c[0], q[1] - c[1]);
    const A = [c[0] - d1[0] * r, c[1] - d1[1] * r];
    const B = [c[0] + d2[0] * r, c[1] + d2[1] * r];
    for (const t of [0, 0.5, 1]) {
      const u = 1 - t;
      out.push([u * u * A[0] + 2 * u * t * c[0] + t * t * B[0], u * u * A[1] + 2 * u * t * c[1] + t * t * B[1], c[2] || 0]);
    }
  }
  return out;
}
function norm2(x, z) { const l = Math.hypot(x, z) || 1; return [x / l, z / l]; }

export const TRACKS = [
  {
    id: 'suncoast', name: 'Suncoast Ring', country: 'Pacific Coast', theme: 'coast',
    description: 'A fast coastal circuit: a 650 m main straight, a technical clifftop complex and a long sweeping back section where aero balance decides the lap.',
    width: 14, barrier: 16, hills: 0.7, defaultTime: 'golden', laps: 5, startIndex: 0,
    tunnels: [{ from: 1868, to: 1950, style: 'short' }, { from: 2430, to: 2636, style: 'mountain' }],
    points: [
      [0, -150, 0], [0, 100, 0], [0, 330, 0.5], [-10, 430, 1], [-55, 495, 2], [-130, 512, 3], [-230, 497, 4],
      [-300, 522, 6], [-360, 590, 8], [-440, 620, 10], [-520, 592, 11], [-560, 520, 11], [-552, 430, 10],
      [-600, 362, 9], [-680, 332, 8], [-740, 262, 7], [-748, 150, 6], [-702, 60, 5], [-690, -60, 4],
      [-722, -170, 3], [-692, -262, 2], [-612, -302, 2], [-522, -272, 1], [-452, -322, 1], [-352, -382, 0.5],
      [-222, -402, 0], [-112, -420, 0], [-32, -392, 0], [0, -310, 0],
    ],
  },
  {
    id: 'ironwood', name: 'Ironwood Park', country: 'Northern Highlands', theme: 'forest',
    description: 'Old-school parkland circuit carved through pine forest. Big elevation change, blind crests and a plunging downhill section that punishes cold brakes.',
    width: 12.5, barrier: 13, hills: 1.8, defaultTime: 'morning', laps: 5, startIndex: 0,
    tunnels: [{ from: 1080, to: 1166, style: 'short' }, { from: 2060, to: 2276, style: 'mountain' }],
    points: [
      [0, 0, 10], [0, 200, 11], [0, 400, 13], [25, 490, 15], [100, 535, 17], [195, 520, 19], [255, 465, 22],
      [275, 380, 24], [340, 305, 26], [445, 290, 27], [540, 325, 29], [615, 400, 31], [640, 500, 33],
      [605, 590, 35], [520, 635, 36], [430, 640, 37], [370, 705, 38], [260, 760, 38], [120, 770, 36],
      [-20, 720, 33], [-120, 630, 30], [-160, 500, 26], [-140, 380, 22], [-190, 250, 18], [-260, 150, 15],
      [-270, 30, 12], [-210, -80, 10], [-120, -140, 9], [-40, -120, 9], [0, -60, 10],
    ],
  },
  {
    id: 'harbour', name: 'Neon Harbour', country: 'Port District', theme: 'city',
    description: 'A night street race between dockside warehouses. Ninety-degree corners, walls on every exit and a 700 m blast along the waterfront.',
    width: 11.5, barrier: 3.2, hills: 0, defaultTime: 'night', laps: 6, startIndex: 0, street: true,
    tunnels: [{ from: 1400, to: 1480, style: 'underpass' }, { from: 2206, to: 2466, style: 'highway' }],
    points: corners([
      [0, 420, 0, 32], [-180, 420, 0, 24], [-180, 560, 0, 24], [-420, 560, 0, 30], [-420, 300, 0, 22],
      [-300, 300, 0, 22], [-300, 120, 0, 30], [-520, 120, 0, 34], [-520, -180, 0, 40], [-250, -260, 0, 30],
      [-120, -180, 0, 20], [0, -260, 0, 28],
    ]),
  },
];

// The fourth circuit is grown from the world seed. Its geometry is worked out only
// when somebody asks for it.
let worldSeed = WORLD_SEED;
const generated = { id: 'seedline', generated: true, theme: 'city', street: true };
for (const k of ['name', 'country', 'description', 'width', 'barrier', 'hills', 'defaultTime', 'laps', 'startIndex', 'points', 'tunnels', 'elevation', 'grid', 'seed']) Object.defineProperty(generated, k, { enumerable: true, get: () => (k === 'name' ? `${cityName(worldSeed)} Street Circuit` : k === 'country' ? cityCharacter(worldSeed).name : cityCircuit(worldSeed)[k]) });
TRACKS.push(generated);
export const setWorldSeed = (seed) => { worldSeed = cleanSeed(seed); return worldSeed; };
export const getWorldSeed = () => worldSeed;

export const trackById = (id) => TRACKS.find((t) => t.id === id) || TRACKS[0];

export const TIMES = {
  morning: { id: 'morning', name: 'Morning', sunElevation: 18, sunAzimuth: 110, exposure: 0.76 },
  noon:    { id: 'noon',    name: 'Midday',  sunElevation: 58, sunAzimuth: 165, exposure: 0.56 },
  golden:  { id: 'golden',  name: 'Golden hour', sunElevation: 11, sunAzimuth: 250, exposure: 0.85 },
  night:   { id: 'night',   name: 'Night',   sunElevation: -12, sunAzimuth: 250, exposure: 0.85 },
};

export const WEATHER = {
  dry:      { id: 'dry', name: 'Dry', wet: 0, cloud: 0.1, ambient: 24 },
  overcast: { id: 'overcast', name: 'Overcast', wet: 0, cloud: 0.8, ambient: 17 },
  rain:     { id: 'rain', name: 'Rain', wet: 1, cloud: 1, ambient: 13 },
};

export const MODES = {
  grandprix:   { id: 'grandprix', name: 'Grand Prix', blurb: 'Standing start, full field, flags, penalties and DRS.', ai: true },
  sprint:      { id: 'sprint', name: 'Sprint', blurb: 'Three-lap dash. Grid order reversed, no DRS for the first lap.', ai: true },
  endurance:   { id: 'endurance', name: 'Endurance', blurb: 'Long race with tyre wear, fuel load and one mandatory pit stop.', ai: true },
  timetrial:   { id: 'timetrial', name: 'Time Trial', blurb: 'Solo running against the clock and your ghost. Track limits delete laps.', ai: false },
  championship:{ id: 'championship', name: 'Championship', blurb: 'Three rounds, one per circuit. 25-18-15-12-10-8-6-4 points plus fastest lap.', ai: true },
};

export const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

export const DRIVERS = [
  { name: 'L. Moreau', code: 'MOR', skill: 0.985, aggression: 0.7 },
  { name: 'K. Tanaka', code: 'TAN', skill: 0.975, aggression: 0.5 },
  { name: 'A. Okafor', code: 'OKA', skill: 0.97, aggression: 0.65 },
  { name: 'S. Lindqvist', code: 'LIN', skill: 0.962, aggression: 0.45 },
  { name: 'R. Duarte', code: 'DUA', skill: 0.955, aggression: 0.8 },
  { name: 'M. Petrova', code: 'PET', skill: 0.95, aggression: 0.55 },
  { name: 'J. Whitlock', code: 'WHI', skill: 0.945, aggression: 0.6 },
  { name: 'D. Castell', code: 'CAS', skill: 0.94, aggression: 0.5 },
  { name: 'E. Novak', code: 'NOV', skill: 0.935, aggression: 0.4 },
];

export const LIVERY_COLORS = ['#e8ecef', '#121417', '#ff3b2f', '#ff6a1a', '#ffd23f', '#38e07b', '#1fb7c7', '#2f6bff', '#6a2bd6', '#ff4fa3', '#8a96a3', '#c9fb61'];

// Handling model for the player's car. Simulation is the plain tyre model;
// Sport and Arcade add tyre grip so the car turns tighter and slides less.
export const HANDLING = {
  simulation: { id: 'simulation', name: 'Simulation', grip: 1.0 },
  sport:      { id: 'sport', name: 'Sport', grip: 1.12 },
  arcade:     { id: 'arcade', name: 'Arcade', grip: 1.26 },
};

// Share of the grip limit the AI drives to (times each driver's skill). Tuned
// against a scripted keyboard driver: Rookie is beatable while learning, Club
// races a clean keyboard lap, Pro needs a tidy one and Alien a near-perfect one.
export const DIFFICULTY = {
  rookie: { id: 'rookie', name: 'Rookie', pace: 0.78 },
  club:   { id: 'club', name: 'Club', pace: 0.85 },
  pro:    { id: 'pro', name: 'Pro', pace: 0.93 },
  alien:  { id: 'alien', name: 'Alien', pace: 1.0 },
};
