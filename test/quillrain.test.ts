import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import { test } from 'node:test';

const root = 'instances/quillrain/';
const own = `${root}tweaks/data/quillrain/`;
const quests = `${root}overrides/config/heracles/`;
const pages = ['moon', 'stroke', 'kept', 'leaf', 'broom', 'element'];

const text = (path: string) => readFile(path, 'utf8');
const readJson = async (path: string) => JSON.parse(await text(path));
const names = async (folder: string) =>
  (await readdir(folder)).map((file) => basename(file, '.json')).sort();
const quest = (id: string) => readJson(`${quests}quests/almanac/${id}.json`);

/** Runs the lines of a rain function that read or set #rain, and returns the new status. */
async function run(name: string, status: number): Promise<number> {
  for (const line of (await text(`${own}function/rain/${name}.mcfunction`)).split('\n')) {
    const guard = /^execute (if|unless) score #rain quillrain matches (\d) run return 0$/.exec(
      line,
    );
    if (guard && (guard[1] === 'if') === (status === Number(guard[2]))) return status;
    const set = /^scoreboard players set #rain quillrain (\d)$/.exec(line);
    if (set) status = Number(set[1]);
  }
  return status;
}

test('the rain follows its transition table', async () => {
  assert.equal(await run('begin', 0), 1);
  assert.equal(await run('pause', 1), 2);
  assert.equal(await run('pause', 2), 2);
  assert.equal(await run('return', 2), 1);
  assert.equal(await run('end', 1), 3);
  assert.equal(await run('end', 2), 3);
});

test('once the rain has ended, nothing brings it back', async () => {
  for (const name of ['pause', 'return', 'end']) assert.equal(await run(name, 3), 3);
  assert.equal(await run('return', 1), 1);
  const begin = await text(`${own}function/start/begin.mcfunction`);
  assert.match(begin, /^execute unless score #rain quillrain matches 1\.\. run function/m);
});

test('each page has an advancement, a quest and supplies', async () => {
  assert.deepEqual(await names(`${own}advancement/page`), [...pages, 'root', 'sky'].sort());
  assert.deepEqual(await names(`${quests}quests/almanac`), [...pages, 'sky', 'washed'].sort());
  for (const id of pages) {
    const { tasks, rewards, dependencies } = await quest(id);
    assert.deepEqual(tasks.done.advancements, [`quillrain:page/${id}`]);
    assert.deepEqual(dependencies, [], 'pages can be done in any order');
    assert.equal(rewards.items.command, `loot give @s loot quillrain:reward/${id}`);
    await readJson(`${own}loot_table/reward/${id}.json`);
  }
});

test('the last page needs the other six', async () => {
  const { criteria } = await readJson(`${own}advancement/page/sky.json`);
  const { advancements } = criteria.done.conditions.player[0].predicate.type_specific;
  assert.deepEqual(
    Object.keys(advancements).sort(),
    pages.map((id) => `quillrain:page/${id}`).sort(),
  );
  assert.deepEqual((await quest('sky')).dependencies, pages);
});

test('quest titles are text the game can read', async () => {
  for (const id of await names(`${quests}quests/almanac`)) {
    const { display } = await quest(id);
    assert.ok(JSON.parse(display.title).text, id);
    assert.ok(JSON.parse(display.subtitle).text, id);
  }
});

test('every function that is called exists', async () => {
  const files = (await readdir(own, { recursive: true })).filter((file) =>
    /\.(json|mcfunction)$/.test(file),
  );
  for (const file of files) {
    const body = await text(`${own}${file}`);
    for (const [, name] of body.matchAll(/function"?:? "?quillrain:([\w/]+)/g)) {
      await text(`${own}function/${name}.mcfunction`);
    }
  }
});
