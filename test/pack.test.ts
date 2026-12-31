import assert from 'node:assert/strict';
import { test } from 'node:test';
import { strFromU8, strToU8, unzipSync } from 'fflate';
import { buildPack, packFileName } from '../src/pack.ts';
import { resolve } from '../src/resolve.ts';
import { fakeApi, instance, version } from './helpers.ts';

const sky = instance({ mods: ['fabric-api'] });
const { lock } = await resolve(sky, fakeApi([version('fabric-api')]));
const recipe = { 'data/sky/recipe/leather.json': strToU8('{"type":"minecraft:smelting"}') };

test('writes the index, overrides and tweaks mod', () => {
  const pack = buildPack('sky', sky, lock, { 'config/a.txt': strToU8('hi') }, recipe);
  const zip = unzipSync(pack);
  assert.deepEqual(Object.keys(zip).sort(), [
    'modrinth.index.json',
    'overrides/config/a.txt',
    'overrides/mods/sky-tweaks.jar',
  ]);
  const index = JSON.parse(strFromU8(zip['modrinth.index.json']!));
  assert.deepEqual(index.dependencies, { minecraft: '1.21.1', 'fabric-loader': '0.20.1' });
  assert.deepEqual(index.files, [
    {
      path: 'mods/fabric-api.jar',
      hashes: { sha1: 'a', sha512: 'b' },
      downloads: ['https://cdn.modrinth.com/data/fabric-api.jar'],
      fileSize: 10,
    },
  ]);
  const jar = unzipSync(zip['overrides/mods/sky-tweaks.jar']!);
  const mod = JSON.parse(strFromU8(jar['fabric.mod.json']!));
  assert.equal(mod.id, 'sky-tweaks');
  assert.ok(mod.description.includes(sky.summary));
  assert.ok(jar['data/sky/recipe/leather.json']);
});

test('gives the same file for the same input', () => {
  assert.deepEqual(
    buildPack('sky', sky, lock, {}, recipe),
    buildPack('sky', sky, lock, {}, recipe),
  );
});

test('stops when the lock is out of date', () => {
  const changed = { ...sky, mods: ['fabric-api', 'sodium'] };
  assert.throws(() => buildPack('sky', changed, lock, {}, {}), /Run: lock sky/);
  assert.throws(() => buildPack('sky', { ...sky, minecraft: '26.1' }, lock, {}, {}), /Run: lock/);
});

test('checks tweaks: folder, JSON and Fabric API', async () => {
  const build = (tweaks: Record<string, Uint8Array>) => buildPack('sky', sky, lock, {}, tweaks);
  assert.throws(() => build({ 'recipe/a.json': strToU8('{}') }), /put it in data/);
  assert.throws(() => build({ 'data/sky/recipe/a.json': strToU8('{') }), /not valid JSON/);
  const { lock: empty } = await resolve(instance(), fakeApi([]));
  assert.throws(() => buildPack('sky', instance(), empty, {}, recipe), /needs Fabric API/);
});

test('the file name has the title and version, and no characters Windows rejects', () => {
  assert.equal(packFileName(sky), 'SkyFarm-v1.0.0.mrpack');
  const odd = instance({ title: "the miner's end: part 2", version: '1.0/beta' });
  assert.equal(packFileName(odd), 'TheMinersEndPart2-v1.0-beta.mrpack');
});
