import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';

const data = 'instances/hourfall/tweaks/data/hourfall/';
const read = (name: string) => readFile(`${data}function/${name}.mcfunction`, 'utf8');
const files = (await readdir(`${data}function`, { recursive: true }))
  .filter((file) => file.endsWith('.mcfunction'))
  .map((file) => file.replaceAll('\\', '/').replace('.mcfunction', ''));
const classes = ['warrior', 'rogue', 'archer', 'wizard', 'paladin', 'priest'];

const first = (source: string) => source.split('\n')[0];
const guard = (score: string, from: string) =>
  `execute unless score ${score} matches ${from} run return fail`;

test('each match state can only be entered from the right one', async () => {
  const moves = { choosing: '0', preparing: '1', fighting: '2', won: '3', lost: '3', over: '4..5' };
  for (const [index, [state, from]] of Object.entries(moves).entries()) {
    const source = await read(`match/${state}`);
    assert.equal(first(source), guard('#match hf.phase', from), state);
    assert.ok(source.includes(`scoreboard players set #match hf.phase ${index + 1}\n`), state);
  }
});

test('each player state can only be entered from the right one', async () => {
  assert.equal(first(await read('player/ready')), guard('@s hf.player', '1'));
  assert.equal(first(await read('player/playing')), guard('@s hf.player', '2'));
  assert.equal(first(await read('player/out')), guard('#match hf.phase', '3'));
});

test('nothing else changes the match or player state', async () => {
  const match = ['building', 'choosing', 'preparing', 'fighting', 'won', 'lost', 'over'];
  const player = ['choosing', 'ready', 'playing', 'out', 'home'];
  const owners = [...match.map((s) => `match/${s}`), ...player.map((s) => `player/${s}`)];
  for (const file of files.filter((name) => !owners.includes(name))) {
    assert.doesNotMatch(await read(file), /players set (#match hf\.phase|@s hf\.player)/, file);
  }
});

test('every function and loot table that is used exists', async () => {
  for (const file of files) {
    const source = await read(file);
    for (const [, name] of source.matchAll(/function hourfall:([\w/]+)/g)) {
      assert.ok(files.includes(name!), `${file}: ${name}`);
    }
    for (const [, name] of source.matchAll(/loot hourfall:([\w/]+(?:\$\(tier\))?)/g)) {
      for (const tier of ['1', '2', '3']) {
        const path = `${data}loot_table/${name!.replace('$(tier)', tier)}.json`;
        assert.ok(existsSync(path), path);
      }
    }
  }
});

test('class numbers mean the same class for kits and relics', async () => {
  const kits = await read('player/playing');
  const relics = await read('relic/give');
  for (const [index, name] of classes.entries()) {
    const chosen = `if score @s hf.class matches ${index + 1} run loot give @s loot hourfall:`;
    assert.ok(kits.includes(`${chosen}kit/${name}\n`), name);
    assert.ok(relics.includes(`${chosen}relic/${name}_$(tier)\n`), name);
  }
});

test('the class book has a button for each class, and one for ready', async () => {
  const { pools } = JSON.parse(await readFile(`${data}loot_table/class_book.json`, 'utf8'));
  const { pages } = pools[0].entries[0].functions[0].components['minecraft:written_book_content'];
  const buttons = JSON.parse(pages[0]).filter((part: { clickEvent?: object }) => part.clickEvent);
  assert.deepEqual(
    buttons.map((part: { clickEvent: { value: string } }) => part.clickEvent.value),
    [1, 2, 3, 4, 5, 6, 7].map((value) => `/trigger hf.pick set ${value}`),
  );
  for (const page of pages) assert.doesNotThrow(() => JSON.parse(page));
});
