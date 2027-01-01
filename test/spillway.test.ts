import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import { test } from 'node:test';

const root = 'instances/spillway/';
const own = `${root}tweaks/data/spillway/`;
const quests = `${root}overrides/config/heracles/quests/repairs/`;

const text = (path: string) => readFile(path, 'utf8');
const readJson = async (path: string) => JSON.parse(await text(path));
const names = async (folder: string) =>
  (await readdir(folder)).map((file) => basename(file, '.json')).sort();

test('the data folders use the plural names of 1.20.1', async () => {
  assert.deepEqual((await readdir(own)).sort(), [
    'advancements',
    'functions',
    'loot_tables',
    'tags',
  ]);
});

test('quest titles are objects, as 1.20.1 reads them', async () => {
  for (const id of await names(quests)) {
    const { display } = await readJson(`${quests}${id}.json`);
    assert.equal(typeof display.title.text, 'string', id);
    assert.equal(typeof display.subtitle.text, 'string', id);
  }
});

test('every quest points to an advancement and a loot table that exist', async () => {
  for (const id of await names(quests)) {
    const { tasks, rewards } = await readJson(`${quests}${id}.json`);
    for (const advancement of tasks.done?.advancements ?? []) {
      const [space, path] = advancement.split(':');
      if (space === 'spillway') await readJson(`${own}advancements/${path}.json`);
    }
    if (rewards.parts) {
      const table = /^loot give @s loot spillway:(.+)$/.exec(rewards.parts.command)?.[1];
      await readJson(`${own}loot_tables/${table}.json`);
    }
  }
});

test('a wheel only counts when it turns, and a dam needs its size', async () => {
  const lines = (await text(`${own}functions/inspect/wheel.mcfunction`)).split('\n');
  const grants = lines.filter((line) => line.includes('advancement grant'));
  assert.equal(grants.length, 3);
  for (const line of grants) assert.match(line, /^execute unless score #speed spillway matches 0 /);
  assert.ok(grants.some((line) => /#dam spillway matches 4\.\. .*repair\/weir$/.test(line)));
  assert.ok(grants.some((line) => /#dam spillway matches 9\.\. .*repair\/dam$/.test(line)));
});

test('the look at a wheel always ends', async () => {
  const step = await text(`${own}functions/inspect/step.mcfunction`);
  assert.match(step, /^scoreboard players remove #steps spillway 1$/m);
  assert.match(step, /^execute if score #steps spillway matches 1\.\. .*inspect\/step$/m);
});

test('the dam mod gets the Flowing Fluids version it was built for', async () => {
  const { files } = await readJson(`${root}instance.lock.json`);
  const fluids = files.find((file: { slug: string }) => file.slug === 'flowing-fluids');
  assert.equal(fluids.version, '1.0.6-fabric-1.20.1');
});

test('water is the only power', async () => {
  const off = [
    'create/recipes/crafting/kinetics/windmill_bearing',
    'create/recipes/crafting/kinetics/steam_engine',
  ];
  for (const path of off) {
    const [condition] = (await readJson(`${root}tweaks/data/${path}.json`))[
      'fabric:load_conditions'
    ];
    assert.equal(condition.condition, 'fabric:not');
  }
  assert.equal((await readJson(`${root}overrides/config/create_nue.json`)).windForceNerf, 0);
});
