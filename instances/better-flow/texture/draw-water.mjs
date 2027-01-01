// Draws the water textures, the pack icon and an animated preview.
// Run from the repo root: node instances/better-flow/texture/draw-water.mjs
import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { crc32, deflateSync } from 'node:zlib';

const HERE = import.meta.dirname;
const PACK = join(HERE, '../overrides/resourcepacks/better-flow-water');
const BLOCKS = join(PACK, 'assets/minecraft/textures/block');
const TILE = 16;
const FRAMES = 32;
const TURN = Math.PI * 2;

const wrap = (value, size) => ((value % size) + size) % size;
const wave = (cycles, at, phase = 0) => Math.sin(TURN * cycles * at + phase);

// Each drop: column, start row, length, and how many tiles it falls per loop.
const DROPS = [
  [1, 3, 3, 3],
  [4, 11, 2, 4],
  [6, 6, 4, 3],
  [9, 14, 3, 4],
  [11, 1, 2, 3],
  [14, 8, 4, 4],
];

/** Falling water: thick streams, with brighter drops running down them. Grey, because biomes tint it. */
function flowPixel(x, y, frame) {
  const t = frame / FRAMES;
  const column = wave(2, x / TILE, 0.6) * 0.5 + wave(5, x / TILE, 2.1) * 0.35;
  const row = (y - t * TILE * 2) / TILE;
  const ripple = wave(1, row, x * 0.9) * 0.3 + wave(2, row, x * 1.7) * 0.2;
  const level = Math.round((column + ripple) * 2.2);
  let grey = 168 + level * 17;
  let alpha = 212 + level * 6;
  for (const [column0, start, length, tiles] of DROPS) {
    if (column0 !== x) continue;
    const tail = wrap(start + t * TILE * tiles - y, TILE);
    if (tail < length) {
      grey = tail < 1 ? 255 : 236 - Math.floor(tail) * 10;
      alpha = 238;
    }
  }
  return [grey, grey, grey, alpha];
}

/** Still water: slow, soft ripples. */
function stillPixel(x, y, frame) {
  const t = frame / FRAMES;
  const u = x / TILE;
  const v = y / TILE;
  const ripple =
    Math.sin(TURN * (u + v + t)) * 0.45 +
    Math.sin(TURN * (2 * v - u - t) + 1.3) * 0.4 +
    Math.sin(TURN * (2 * u - v + 2 * t) + 2.6) * 0.3;
  const crest = ripple > 0.82;
  const grey = crest ? 218 : 160 + Math.round(ripple * 2) * 9;
  return [grey, grey, grey, crest ? 200 : 182];
}

const raster = (width, height, pixel) => {
  const data = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) data.set(pixel(x, y), (y * width + x) * 4);
  }
  return { width, height, data };
};

const scale = ({ width, height, data }, by) =>
  raster(width * by, height * by, (x, y) => {
    const at = (Math.floor(y / by) * width + Math.floor(x / by)) * 4;
    return data.subarray(at, at + 4);
  });

function chunk(type, body) {
  const head = Buffer.alloc(8);
  head.writeUInt32BE(body.length);
  head.write(type, 4, 'latin1');
  const check = Buffer.alloc(4);
  check.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), body])));
  return Buffer.concat([head, body, check]);
}

/** One image, or several as an animated PNG. */
function png(images, delay = 50) {
  const [{ width, height }] = images;
  const ints = (...values) => {
    const out = Buffer.alloc(values.length * 4);
    values.forEach((value, i) => out.writeUInt32BE(value, i * 4));
    return out;
  };
  const packed = images.map(({ data }) => {
    const rows = [];
    for (let y = 0; y < height; y++) {
      rows.push(Buffer.from([0]), data.subarray(y * width * 4, (y + 1) * width * 4));
    }
    return deflateSync(Buffer.concat(rows), { level: 9 });
  });
  const parts = [
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', Buffer.concat([ints(width, height), Buffer.from([8, 6, 0, 0, 0])])),
  ];
  let sequence = 0;
  if (images.length > 1) parts.push(chunk('acTL', ints(images.length, 0)));
  packed.forEach((body, i) => {
    if (images.length > 1) {
      const timing = Buffer.from([delay >> 8, delay & 255, 1000 >> 8, 1000 & 255, 0, 0]);
      parts.push(chunk('fcTL', Buffer.concat([ints(sequence++, width, height, 0, 0), timing])));
    }
    parts.push(
      i === 0 ? chunk('IDAT', body) : chunk('fdAT', Buffer.concat([ints(sequence++), body])),
    );
  });
  parts.push(chunk('IEND', Buffer.alloc(0)));
  return Buffer.concat(parts);
}

// ---- a small scene, for the icon and the preview ----
const TINT = [70, 142, 236];
const ROCK = [
  [58, 64, 74],
  [74, 82, 92],
  [92, 101, 110],
];
function scenePixel(x, y, frame) {
  const inFall = x >= 8 && x < 24 && y < 24;
  const pool = y >= 24;
  const rock = ROCK[wrap(Math.floor(x / 4) * 7 + Math.floor((y + (x >> 2)) / 3) * 5, 3)];
  const back = pool ? [30, 40, 58] : inFall ? [44, 50, 62] : rock;
  // Foam where the fall lands: uneven, thinner towards the sides, and always moving.
  const fromEdge = Math.min(x - 5, 26 - x);
  const churn = wave(3, x / TILE, (frame / FRAMES) * TURN) + wave(5, x / TILE, y * 1.9);
  if (y >= 22 && y < 27 && fromEdge >= 0 && churn > Math.abs(y - 24) * 0.75 - fromEdge * 0.2) {
    return y < 24 || churn > 0.7 ? [236, 247, 255, 255] : [164, 206, 246, 255];
  }
  if (!inFall && !pool) return [...back, 255];
  const [grey, , , alpha] = pool
    ? stillPixel(x % TILE, y % TILE, frame)
    : flowPixel(x % TILE, y % TILE, frame);
  const a = alpha / 255;
  return [...TINT.map((c, i) => Math.round(((c * grey) / 190) * a + back[i] * (1 - a))), 255].map(
    (c) => Math.min(255, c),
  );
}

// ---- files ----
const save = (path, content) => writeFileSync(path, content);
const json = (value) => JSON.stringify(value, null, 2) + '\n';
mkdirSync(BLOCKS, { recursive: true });

// The flow texture is two tiles wide and high, because the game shows one quarter of it on a side.
const flow = raster(TILE * 2, TILE * 2 * FRAMES, (x, y) =>
  flowPixel(x % TILE, (y % (TILE * 2)) % TILE, Math.floor(y / (TILE * 2))),
);
const still = raster(TILE, TILE * FRAMES, (x, y) => stillPixel(x, y % TILE, Math.floor(y / TILE)));
save(join(BLOCKS, 'water_flow.png'), png([flow]));
save(join(BLOCKS, 'water_still.png'), png([still]));
save(join(BLOCKS, 'water_overlay.png'), png([raster(TILE, TILE, (x, y) => stillPixel(x, y, 0))]));
save(join(BLOCKS, 'water_flow.png.mcmeta'), json({ animation: {} }));
save(join(BLOCKS, 'water_still.png.mcmeta'), json({ animation: { frametime: 3 } }));

const scene = (frame) => raster(32, 32, (x, y) => scenePixel(x, y, frame));
save(join(HERE, '../overrides/icon.png'), png([scale(scene(0), 16)]));
save(join(PACK, 'pack.png'), png([scale(scene(0), 4)]));
const frames = Array.from({ length: FRAMES }, (_, frame) => scale(scene(frame), 10));
save(join(HERE, 'preview.png'), png(frames));
save(
  join(PACK, 'pack.mcmeta'),
  json({
    pack: {
      pack_format: 34,
      supported_formats: { min_inclusive: 15, max_inclusive: 34 },
      description: 'Full falling water with running drops, by Sprucetrap',
    },
  }),
);
