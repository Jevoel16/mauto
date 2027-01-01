import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

const own = 'instances/better-flow/tweaks/data/better_flow/';
const lines = async (name: string) =>
  (await readFile(`${own}function/${name}.mcfunction`, 'utf8'))
    .split('\n')
    .filter((line) => line && !line.startsWith('#'));

type Blocks = Map<string, 'water' | 'air' | 'slab'>;
const CELLS = [0, 1, 2];

/** Runs trench/closed_x or closed_z at 0 0 0. Every block that isn't listed is stone. */
async function closed(axis: 'x' | 'z', blocks: Blocks): Promise<boolean> {
  const open = ['water', 'air'];
  for (const line of await lines(`trench/closed_${axis}`)) {
    if (line === 'return 1') return true;
    const [, test, spot, tag] =
      /^execute (if|unless) block (.+) #better_flow:(open|leaky) run return fail$/.exec(line)!;
    const key = spot!.replaceAll('~', '').split(' ').map(Number).join(' ');
    const block = blocks.get(key) ?? 'stone';
    const matches = tag === 'open' ? open.includes(block) : block !== 'stone';
    if (matches === (test === 'if')) return false;
  }
  throw new Error('the function never returned');
}
const trench = (axis: 'x' | 'z'): Blocks =>
  new Map(CELLS.map((i) => [axis === 'x' ? `${i} 0 0` : `0 0 ${i}`, 'water']));

test('a trench with a border on every side is closed', async () => {
  for (const axis of ['x', 'z'] as const) assert.equal(await closed(axis, trench(axis)), true);
});

test('one missing side or floor block opens the trench', async () => {
  for (const axis of ['x', 'z'] as const) {
    const border = [
      [-1, 0, 0],
      [3, 0, 0],
      ...CELLS.flatMap((i) => [
        [i, 0, 1],
        [i, 0, -1],
        [i, -1, 0],
      ]),
    ];
    assert.equal(border.length, 11);
    for (const [along, y, across] of border) {
      const key = axis === 'x' ? `${along} ${y} ${across}` : `${across} ${y} ${along}`;
      for (const hole of ['air', 'slab'] as const) {
        assert.equal(await closed(axis, trench(axis).set(key, hole)), false, `${axis} ${key}`);
      }
    }
  }
});

test('a block inside the trench stops it', async () => {
  const blocks = trench('x');
  blocks.delete('1 0 0');
  assert.equal(await closed('x', blocks), false);
});

test('a trench needs two buckets', async () => {
  for (const axis of ['x', 'z']) {
    const ready = await lines(`trench/ready_${axis}`);
    assert.ok(ready.includes('execute unless score #pours bf.pours matches 2.. run return fail'));
  }
});

test('a bucket dries up one level at a time, in 8 steps', async () => {
  const steps = new Map(
    (await lines('bucket/dry')).flatMap((line) => {
      const step =
        /water\[level=(\d)\] run return run setblock ~ ~ ~ minecraft:(?:water\[level=(\d)\]|air)$/.exec(
          line,
        );
      return step ? [[Number(step[1]), step[2] === undefined ? null : Number(step[2])]] : [];
    }) as [number, number | null][],
  );
  let level: number | null = 0;
  let count = 0;
  while (level !== null) {
    level = steps.get(level)!;
    count++;
  }
  assert.equal(count, 8);
});

test('every function that is called exists', async () => {
  const names = (await readdir(`${own}function`, { recursive: true }))
    .filter((file) => file.endsWith('.mcfunction'))
    .map((file) => file.replaceAll('\\', '/').replace('.mcfunction', ''));
  for (const name of names) {
    for (const line of await lines(name)) {
      for (const [, called] of line.matchAll(/function better_flow:([\w/]+)/g)) {
        assert.ok(names.includes(called!), `${name} calls ${called}`);
      }
    }
  }
});

test('the falling water texture is not hidden', async () => {
  const config = JSON.parse(
    await readFile('instances/better-flow/overrides/config/flowing_fluids.json', 'utf8'),
  );
  assert.equal(config.hideFlowingTexture, false);
});

test('a broken spring dries up instead of staying forever', async () => {
  const keep = await lines('trench/keep');
  assert.equal(keep.at(-1), 'kill @s');
  for (const axis of ['x', 'z']) {
    assert.ok(keep.some((line) => line.endsWith(`better_flow:trench/release_${axis}`)));
    assert.equal((await lines(`trench/release_${axis}`)).length, 3);
  }
});

test('water that ran off is found, the nearest first', async () => {
  const spots = (await lines('bucket/follow')).map((line) => {
    const [, look, go] = /^execute if block (.+) minecraft:water run return run tp @s (.+)$/.exec(
      line,
    )!;
    assert.equal(look, go);
    return look!.split(' ').map((part) => Number(part.slice(1)));
  });
  const has = (spot: number[]) => spots.some((other) => String(other) === String(spot));
  for (const spot of [
    [1, -1, 1],
    [-3, 0, 3],
    [0, -2, 0],
  ])
    assert.ok(has(spot), String(spot));
  assert.ok(spots.slice(0, 5).every(([x, , z]) => Math.abs(x!) + Math.abs(z!) <= 1));
});

test('a natural lake is topped up around the bucket, not only under it', async () => {
  const refill = await lines('natural/refill');
  for (const level of [1, 2]) {
    assert.ok(refill.some((line) => line.endsWith(`replace minecraft:water[level=${level}]`)));
  }
});
