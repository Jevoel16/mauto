import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { strToU8, unzipSync } from 'fflate';
import { buildOwnMod } from '../src/pack.ts';

const assets = 'mods/better-rain/files/assets/';
const readJson = async (path: string) => JSON.parse(await readFile(path, 'utf8'));
const kinds: Record<string, { spriteLocations: string[]; biomeList?: { entries: string[] } }> =
  await readJson(`${assets}particlerain/particles.json`);

test('there are eight kinds of rain, each with a name in the menu', async () => {
  const names = await readJson(`${assets}particlerain/lang/en_us.json`);
  assert.equal(Object.keys(kinds).length, 8);
  for (const id of Object.keys(kinds)) {
    assert.match(id, /^better_/, 'an original entry would be changed without the prefix');
    assert.ok(names[`particlerain.${id}`], id);
  }
});

test('every drop has a picture', async () => {
  for (const { spriteLocations } of Object.values(kinds)) {
    for (const sprite of spriteLocations) {
      const [space, name] = sprite.split(':');
      await access(`${assets}${space}/textures/particle/${name}.png`);
    }
  }
});

test('no biome gets two kinds that replace the normal rain', async () => {
  const { rain } = await readJson(
    'instances/better-flow/overrides/config/particlerain/particles.json',
  );
  const replaced: string[] = rain.biomeList.entries;
  assert.equal(rain.biomeList.isWhitelist, false);
  assert.equal(new Set(replaced).size, replaced.length);
  const covered = Object.values(kinds).flatMap(({ biomeList }) => biomeList?.entries ?? []);
  for (const biome of replaced) assert.ok(covered.includes(biome), biome);
});

test('one of our own mods keeps its fabric.mod.json and needs one', () => {
  const about = strToU8('{"id":"drip","version":"2.0.0"}');
  const { file, jar } = buildOwnMod('drip', { 'fabric.mod.json': about });
  assert.equal(file, 'drip-2.0.0.jar');
  assert.deepEqual(Object.keys(unzipSync(jar)), ['fabric.mod.json']);
  assert.throws(() => buildOwnMod('drip', {}), /needs a fabric\.mod\.json/);
  assert.throws(
    () => buildOwnMod('drip', { 'fabric.mod.json': about, 'assets/a/b.json': strToU8('{') }),
    /not valid JSON/,
  );
});

test('no rain is tinted yellow', () => {
  for (const [id, kind] of Object.entries(kinds)) {
    const { customTint } = kind as { customTint?: string };
    if (!customTint) continue;
    const [red, , blue] = [1, 3, 5].map((at) => parseInt(customTint.slice(at, at + 2), 16));
    assert.ok(blue! >= red!, `${id} is ${customTint}`);
  }
});
