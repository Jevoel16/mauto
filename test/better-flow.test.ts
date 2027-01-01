import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const root = 'instances/better-flow/';
const pack = `${root}overrides/resourcepacks/better-flow-water/`;
const block = `${pack}assets/minecraft/textures/block/`;

const readJson = async (path: string) => JSON.parse(await readFile(path, 'utf8'));
const size = async (path: string) => {
  const png = await readFile(path);
  return [png.readUInt32BE(16), png.readUInt32BE(20)];
};

test('the water textures have whole frames', async () => {
  assert.deepEqual(await size(`${block}water_flow.png`), [32, 32 * 32]);
  assert.deepEqual(await size(`${block}water_still.png`), [16, 16 * 32]);
  for (const name of ['water_flow', 'water_still']) {
    assert.ok((await readJson(`${block}${name}.png.mcmeta`)).animation, name);
  }
});

test('the resource pack is turned on and fits Minecraft 1.21.1', async () => {
  const options = await readFile(`${root}overrides/options.txt`, 'utf8');
  assert.match(options, /^resourcePacks:.*"file\/better-flow-water"/m);
  assert.equal((await readJson(`${pack}pack.mcmeta`)).pack.pack_format, 34);
});

test('Sodium stays at the version Effective can run with', async () => {
  const { files } = await readJson(`${root}instance.lock.json`);
  const sodium = files.find((file: { slug: string }) => file.slug === 'sodium');
  assert.equal(sodium.version, 'mc1.21.1-0.6.13-fabric');
});
