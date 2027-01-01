// Writes particles.json, the names in the menu and the settings Better Flow uses.
// Run from the repo root: node mods/better-rain/source/write-rain.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const FILES = join(import.meta.dirname, '../files');
const REPO = join(import.meta.dirname, '../../..');
const save = (path, value) => {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, JSON.stringify(value, null, 2) + '\n');
};
const sprites = (name, count) =>
  Array.from({ length: count }, (_, i) => `better_rain:${name}_${i}`);
const only = (names) => ({ entries: names.map((name) => `minecraft:${name}`), isWhitelist: true });

const BIOMES = {
  drizzle: [
    'forest',
    'birch_forest',
    'old_growth_birch_forest',
    'taiga',
    'old_growth_pine_taiga',
    'old_growth_spruce_taiga',
  ],
  downpour: ['jungle', 'bamboo_jungle', 'sparse_jungle', 'dark_forest'],
  sideways: [
    'windswept_hills',
    'windswept_forest',
    'windswept_gravelly_hills',
    'stony_shore',
    'beach',
    'ocean',
    'deep_ocean',
    'cold_ocean',
    'deep_cold_ocean',
  ],
  mist: ['swamp', 'mangrove_swamp'],
  sun_shower: [
    'plains',
    'sunflower_plains',
    'flower_forest',
    'meadow',
    'warm_ocean',
    'lukewarm_ocean',
    'deep_lukewarm_ocean',
  ],
  petals: ['cherry_grove'],
};
const water = { tintType: 'WATER', rotationType: 'RELATIVE_VELOCITY' };

const kinds = {
  drizzle: {
    name: 'Drizzle',
    density: 1,
    weather: 'ONLY_DURING_NORMAL_WEATHER',
    biomeList: only(BIOMES.drizzle),
    gravity: 0.45,
    windStrength: 0.25,
    stormWindStrength: 0.4,
    size: 0.6,
    opacity: 1,
    spriteLocations: sprites('drizzle', 4),
    ...water,
  },
  downpour: {
    name: 'Downpour',
    density: 1,
    weather: 'DURING_WEATHER',
    biomeList: only(BIOMES.downpour),
    gravity: 1.3,
    windStrength: 0.15,
    stormWindStrength: 0.4,
    size: 0.9,
    spriteLocations: sprites('downpour', 4),
    ...water,
  },
  sideways: {
    name: 'Sideways rain',
    density: 1,
    weather: 'DURING_WEATHER',
    biomeList: only(BIOMES.sideways),
    gravity: 0.7,
    windStrength: 1.2,
    stormWindStrength: 1.8,
    size: 0.9,
    spriteLocations: sprites('sideways', 4),
    ...water,
  },
  mist: {
    name: 'Misty rain',
    density: 1,
    weather: 'DURING_WEATHER',
    biomeList: only(BIOMES.mist),
    gravity: 0.12,
    windStrength: 0.2,
    stormWindStrength: 0.5,
    size: 0.8,
    opacity: 0.9,
    spriteLocations: sprites('mist', 4),
    tintType: 'WATER',
    rotationType: 'COPY_CAMERA',
  },
  sun_shower: {
    name: 'Sun shower',
    density: 0.7,
    weather: 'ONLY_DURING_NORMAL_WEATHER',
    biomeList: only(BIOMES.sun_shower),
    gravity: 0.8,
    windStrength: 0.1,
    stormWindStrength: 0.3,
    size: 0.7,
    spriteLocations: sprites('sun_shower', 4),
    tintType: 'CUSTOM',
    customTint: '#DCEEFF',
    rotationType: 'RELATIVE_VELOCITY',
  },
  petals: {
    name: 'Petal rain',
    density: 0.9,
    weather: 'DURING_WEATHER',
    biomeList: only(BIOMES.petals),
    gravity: 0.08,
    windStrength: 0.3,
    stormWindStrength: 0.7,
    rotationAmount: 0.3,
    size: 0.16,
    spriteLocations: sprites('petal', 3),
    tintType: 'NONE',
    rotationType: 'COPY_CAMERA',
  },
  storm_sheet: {
    name: 'Storm sheets',
    density: 0.7,
    weather: 'ONLY_DURING_STORMY_WEATHER',
    gravity: 1.1,
    windStrength: 0.8,
    stormWindStrength: 1.4,
    size: 1,
    opacity: 0.9,
    spriteLocations: sprites('storm_sheet', 4),
    ...water,
  },
  leaf_drips: {
    name: 'Dripping leaves',
    density: 0.08,
    weather: 'DURING_WEATHER',
    spawnPos: 'BLOCK_BOTTOM',
    needsSkyAccess: false,
    blockList: { entries: ['#minecraft:leaves'], isWhitelist: true },
    gravity: 0.5,
    windStrength: 0,
    stormWindStrength: 0.1,
    size: 0.25,
    spriteLocations: sprites('drop', 2),
    tintType: 'WATER',
    rotationType: 'VERTICAL',
  },
};

const entries = Object.entries(kinds).map(([id, { name, ...data }]) => [
  `better_${id}`,
  name,
  data,
]);
save(
  join(FILES, 'assets/particlerain/particles.json'),
  Object.fromEntries(entries.map(([id, , data]) => [id, data])),
);
save(
  join(FILES, 'assets/particlerain/lang/en_us.json'),
  Object.fromEntries(
    entries.map(([id, name]) => [`particlerain.${id}`, `Better ${name.toLowerCase()}`]),
  ),
);

// In Better Flow, normal rain steps aside where a Better Rain kind takes over.
const replaced = ['drizzle', 'downpour', 'sideways', 'mist', 'sun_shower'].flatMap(
  (id) => BIOMES[id],
);
save(join(REPO, 'instances/better-flow/overrides/config/particlerain/particles.json'), {
  rain: { biomeList: { ...only(replaced), isWhitelist: false } },
});
