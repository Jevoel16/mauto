// Draws the raindrops and the icon. Run from the repo root: node mods/better-rain/source/draw-rain.mjs
import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { crc32, deflateSync } from 'node:zlib';

const ASSETS = join(import.meta.dirname, '../files/assets/better_rain');
const SIZE = 16;
const CLEAR = [0, 0, 0, 0];

// The same seed gives the same drops every time.
let seed = 7;
const random = () => {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
};
const pick = (from, to) => from + Math.floor(random() * (to - from + 1));
const grey = (light, alpha) => [light, light, light, alpha];

const blank = (size) => Array.from({ length: size }, () => Array(size).fill(CLEAR));
const dot = (image, x, y, colour) => {
  if (image[y]?.[x]) image[y][x] = colour;
};

/** Falling lines that fade towards the top. Lean moves the top of the line sideways. */
function streaks({ count, length, width = 1, alpha, lean = 0 }) {
  const image = blank(SIZE);
  for (let i = 0; i < count; i++) {
    const x = pick(1, SIZE - 1 - width);
    const size = pick(length[0], length[1]);
    const bottom = pick(size, SIZE - 1);
    for (let step = 0; step < size; step++) {
      const fade = 1 - step / size;
      for (let w = 0; w < width; w++) {
        const at = x + w + Math.round(step * lean);
        dot(image, at, bottom - step, grey(step ? 215 : 255, Math.round(alpha * fade)));
      }
    }
  }
  return image;
}

function specks(count, alpha) {
  const image = blank(SIZE);
  for (let i = 0; i < count; i++) dot(image, pick(1, 14), pick(1, 14), grey(240, alpha));
  return image;
}

const shape = (rows, colours) => rows.map((row) => [...row].map((key) => colours[key] ?? CLEAR));
const centre = (small) => {
  const image = blank(SIZE);
  const x = (SIZE - small[0].length) >> 1;
  const y = (SIZE - small.length) >> 1;
  small.forEach((row, dy) => row.forEach((colour, dx) => dot(image, x + dx, y + dy, colour)));
  return image;
};
const PINK = { a: [246, 176, 200, 235], b: [255, 214, 226, 245], c: [219, 126, 163, 235] };
const DROP = { a: grey(190, 200), b: grey(225, 225), c: grey(255, 245) };

const sprites = {
  drizzle: () => streaks({ count: 5, length: [2, 3], alpha: 150 }),
  downpour: () => streaks({ count: 7, length: [8, 14], width: 2, alpha: 205 }),
  sideways: () => streaks({ count: 6, length: [7, 12], alpha: 190 }),
  mist: () => specks(9, 120),
  sun_shower: () => streaks({ count: 3, length: [4, 7], alpha: 230 }),
  storm_sheet: () => streaks({ count: 15, length: [10, 15], alpha: 130 }),
};
const petals = [
  ['.ab.', 'abba', 'cabb', '.ca.'],
  ['..ab', '.abb', 'cab.', 'cc..'],
  ['.aa.', 'abbc', '.cc.'],
];
const drops = [
  ['.b.', '.b.', 'abb', 'acb', '.a.'],
  ['.b.', 'acb', 'abb', '.a.'],
];

function png(rows) {
  const chunk = (type, body) => {
    const head = Buffer.alloc(8);
    head.writeUInt32BE(body.length);
    head.write(type, 4, 'latin1');
    const check = Buffer.alloc(4);
    check.writeUInt32BE(crc32(Buffer.concat([head.subarray(4), body])));
    return Buffer.concat([head, body, check]);
  };
  const header = Buffer.alloc(13);
  header.writeUInt32BE(rows[0].length, 0);
  header.writeUInt32BE(rows.length, 4);
  header.set([8, 6, 0, 0, 0], 8);
  const body = Buffer.concat(rows.map((row) => Buffer.from([0, ...row.flat()])));
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(body, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const folder = join(ASSETS, 'textures/particle');
mkdirSync(folder, { recursive: true });
const save = (name, image) => writeFileSync(join(folder, `${name}.png`), png(image));
for (const [name, draw] of Object.entries(sprites)) {
  for (let i = 0; i < 4; i++) save(`${name}_${i}`, draw());
}
petals.forEach((rows, i) => save(`petal_${i}`, centre(shape(rows, PINK))));
drops.forEach((rows, i) => save(`drop_${i}`, centre(shape(rows, DROP))));

// ---- icon: one cloud, with a different rain under each part of it ----
const icon = Array.from({ length: 32 }, (_, y) =>
  Array.from({ length: 32 }, () => [22 + y, 34 + y, 62 + y, 255]),
);
const puffs = [
  [9, 9, 5],
  [16, 7, 6],
  [23, 9, 5],
];
for (let y = 0; y < 14; y++) {
  for (let x = 0; x < 32; x++) {
    const cloud = puffs.some(([cx, cy, r]) => Math.hypot(x - cx, y - cy) < r);
    if (cloud || (y > 8 && y < 14 && x > 4 && x < 28)) {
      icon[y][x] =
        y > 11 ? [126, 142, 168, 255] : y > 8 ? [176, 190, 210, 255] : [226, 234, 244, 255];
    }
  }
}
const line = (x, y, length, lean, colour) => {
  for (let i = 0; i < length; i++) dot(icon, x - Math.round(i * lean), y + i, [...colour, 255]);
};
for (const [x, y] of [
  [5, 16],
  [7, 20],
  [5, 25],
  [8, 28],
  [8, 15],
])
  line(x, y, 2, 0, [150, 196, 240]);
for (const [x, y] of [
  [11, 16],
  [13, 18],
  [15, 15],
  [12, 24],
  [14, 25],
])
  line(x, y, 6, 0, [74, 150, 240]);
for (const [x, y] of [
  [20, 16],
  [22, 21],
  [20, 26],
])
  line(x, y, 4, 0, [232, 244, 255]);
for (const [x, y] of [
  [25, 16],
  [28, 20],
  [25, 25],
]) {
  dot(icon, x, y, PINK.a);
  dot(icon, x + 1, y, PINK.b);
  dot(icon, x, y + 1, PINK.c);
  dot(icon, x + 1, y + 1, PINK.a);
}
const big = Array.from({ length: 512 }, (_, y) =>
  Array.from({ length: 512 }, (_, x) => icon[y >> 4][x >> 4]),
);
writeFileSync(join(ASSETS, 'icon.png'), png(big));
