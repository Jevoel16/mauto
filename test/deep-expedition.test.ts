import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const data = 'instances/deep-expedition/tweaks/data/';
const powers = await readFile(`${data}deep_expedition/function/boss_powers.mcfunction`, 'utf8');
const readJson = async (path: string) => JSON.parse(await readFile(data + path, 'utf8'));

test('every boss gives 2 hearts, tied to its own goal', async () => {
  const champion = await readJson('deep_expedition/advancement/champion.json');
  const hearts = powers.matchAll(
    /advancements=\{deep_expedition:(\w+)=true\}\] run attribute @s minecraft:generic\.max_health modifier add deep_expedition:\1 4 add_value/g,
  );
  const bosses = [];
  for (const [, goal] of hearts) {
    const { criteria } = await readJson(`deep_expedition/advancement/${goal}.json`);
    bosses.push(criteria.kill.conditions.entity.type);
  }
  const expected = Object.values<typeof champion>(champion.criteria).map(
    (kill) => kill.conditions.entity.type,
  );
  assert.deepEqual(bosses.sort(), expected.sort());
});

test('the powers start with the world and keep running', async () => {
  const load = await readJson('minecraft/tags/function/load.json');
  assert.deepEqual(load.values, ['deep_expedition:boss_powers']);
  assert.match(powers, /^schedule function deep_expedition:boss_powers 1s replace$/m);
});

test('every guidebook page is valid text', async () => {
  const { pools } = await readJson('deep_expedition/loot_table/start.json');
  const book = pools.at(-1).entries[0].functions[0].components['minecraft:written_book_content'];
  for (const page of book.pages) assert.doesNotThrow(() => JSON.parse(page), page);
});
