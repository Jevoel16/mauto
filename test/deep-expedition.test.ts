import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import { test } from 'node:test';

const root = 'instances/deep-expedition/';
const data = `${root}tweaks/data/`;
const own = `${data}deep_expedition/`;
const book = `${root}tweaks/assets/deep-expedition-tweaks/patchouli_books/field_guide/en_us/`;
const quests = `${root}overrides/config/heracles/`;

const readJson = async (path: string) => JSON.parse(await readFile(path, 'utf8'));
const jsonIn = async (folder: string) =>
  (await readdir(folder, { recursive: true })).filter((file) => file.endsWith('.json'));

const powers = await readFile(`${own}function/boss_powers.mcfunction`, 'utf8');
const bosses = ['gauntlet', 'night_lich', 'obsidilith', 'void_blossom'];
const allQuests = new Map(
  await Promise.all(
    (await jsonIn(`${quests}quests`)).map(
      async (file) => [basename(file, '.json'), await readJson(`${quests}quests/${file}`)] as const,
    ),
  ),
);

/** Every value of a key, at any depth. */
function valuesOf(node: unknown, key: string): unknown[] {
  if (typeof node !== 'object' || node === null) return [];
  return Object.entries(node).flatMap(([name, value]) => [
    ...(name === key ? [value] : []),
    ...valuesOf(value, key),
  ]);
}

test('every boss gives 2 hearts', () => {
  const hearts = powers.matchAll(
    /advancements=\{deep_expedition:(\w+)=true\}\] run attribute @s minecraft:generic\.max_health modifier add deep_expedition:\1 4 add_value/g,
  );
  assert.deepEqual([...hearts].map(([, boss]) => boss).sort(), bosses);
});

test('the powers start with the world and keep running', async () => {
  const load = await readJson(`${data}minecraft/tags/function/load.json`);
  assert.ok(load.values.includes('deep_expedition:boss_powers'));
  assert.match(powers, /^schedule function deep_expedition:boss_powers 1s replace$/m);
});

test('a boss win is shared with players nearby', async () => {
  for (const boss of [...bosses, 'dragon']) {
    const { rewards } = await readJson(`${own}advancement/${boss}.json`);
    assert.equal(rewards.function, `deep_expedition:won/${boss}`);
    const won = await readFile(`${own}function/won/${boss}.mcfunction`, 'utf8');
    assert.ok(won.includes(`grant @a[distance=..100] only deep_expedition:${boss}\n`));
  }
});

test('quests only depend on quests that exist, and all can be reached', () => {
  const reached = new Set<string>();
  for (let before = -1; before !== reached.size;) {
    before = reached.size;
    for (const [id, { dependencies }] of allQuests) {
      if (dependencies.every((dependency: string) => reached.has(dependency))) reached.add(id);
    }
  }
  assert.deepEqual([...reached].sort(), [...allQuests.keys()].sort());
});

test('every quest is in a listed chapter, with no two in the same place', async () => {
  const chapters = (await readFile(`${quests}groups.txt`, 'utf8')).trim().split(/\r?\n/);
  const places = [...allQuests.values()].map(({ display }) => {
    const [[chapter, { position }]] = Object.entries<{ position: number[] }>(display.groups) as [
      [string, { position: number[] }],
    ];
    assert.ok(chapters.includes(chapter), chapter);
    return `${chapter} ${position}`;
  });
  assert.equal(new Set(places).size, places.length);
});

test('every quest has a title the game can read', () => {
  for (const [id, { display }] of allQuests) {
    // Anything but text written as JSON shows up as "New Quest".
    for (const text of [display.title, display.subtitle]) assert.ok(JSON.parse(text).text, id);
  }
});

test('quests point at loot, goals and places that exist', async () => {
  for (const quest of allQuests.values()) {
    const ids = [
      ...valuesOf(quest, 'command').map((command) => [
        'loot_table',
        /^(?:execute in minecraft:overworld run )?loot give @s loot (\S+)$/.exec(
          String(command),
        )?.[1],
      ]),
      ...valuesOf(quest, 'advancements')
        .flat()
        .map((id) => ['advancement', id]),
      ...valuesOf(quest, 'structures').map((id) => ['tags/worldgen/structure', id]),
    ] as [string, string][];
    for (const [folder, id] of ids) {
      const [namespace, path] = id.replace('#', '').split(':');
      if (namespace === 'deep_expedition') await access(`${own}${folder}/${path}.json`);
    }
  }
});

test('the first boss is close to spawn', async () => {
  const { placement } = await readJson(`${own}worldgen/structure_set/near_void_blossom.json`);
  // The game puts the first ring 4 times the distance away, plus or minus 1.25 times, in chunks.
  assert.ok(placement.distance * (4 + 1.25) * 16 < 600);
});

test('field guide entries have a category and fit on the page', async () => {
  for (const file of await jsonIn(`${book}entries`)) {
    const { category, pages } = await readJson(`${book}entries/${file}`);
    await access(`${book}categories/${category.split(':')[1]}.json`);
    for (const { text } of pages) {
      assert.ok(text.replace(/\$\([^)]*\)/g, '').length <= 260, `${file}: ${text}`);
    }
  }
});

test('no two default keys are the same', async () => {
  const options = await readFile(`${root}overrides/options.txt`, 'utf8');
  const keys = [...options.matchAll(/^key_.*:(key\.keyboard\.\w+)$/gm)]
    .map(([, key]) => key)
    .filter((key) => key !== 'key.keyboard.unknown');
  assert.equal(new Set(keys).size, keys.length);
});

test('extra loot goes to dungeon chests, better loot to treasure', async () => {
  const { regex_injectors: pools } = await readJson(
    `${root}overrides/config/rpg_series/loot_misc.json`,
  );
  // The class mods use the first pattern that matches, ignoring case.
  const lootOf = (table: string) => {
    const pattern = Object.keys(pools).find((regex) => new RegExp(regex, 'i').test(table));
    return pattern ? (valuesOf(pools[pattern], 'id') as string[]) : [];
  };
  const star = 'bosses_of_mass_destruction:soul_star';
  for (const table of [
    'dungeons_arise:chests/foundry/foundry_treasure',
    'nova_structures:chests/nether_keep/vault_keep',
    'mns:vaults/warped_citadel/main',
    'mvs:cathedral_rare',
  ]) {
    assert.ok(lootOf(table).includes(star), table);
  }
  for (const table of [
    'dungeons_arise:chests/foundry/foundry_normal',
    'betterdungeons:small_dungeon/chests/loot_piles',
    'mvs:cartographer_tower',
  ]) {
    assert.ok(lootOf(table).includes('minecraft:lantern'), table);
    assert.ok(!lootOf(table).includes(star), table);
  }
  for (const table of [
    'dungeons_arise:chests/foundry/foundry_barrels',
    'nova_structures:pots/pot_basic',
    'mvs:cart',
    'minecraft:chests/simple_dungeon',
    'minecraft:blocks/chest',
  ]) {
    assert.deepEqual(lootOf(table), [], table);
  }
});

test('no quest can finish while the player is still joining', () => {
  // The game gets the quest list after joining. A quest that is done before that disconnects it.
  const first = [...allQuests.values()].filter(({ dependencies }) => dependencies.length === 0);
  for (const { tasks } of first) assert.deepEqual(valuesOf(tasks, 'type'), ['heracles:check']);
});

test('a new player only stays where no dungeon is near', async () => {
  const start = `${own}function/start/`;
  const load = await readJson(`${data}minecraft/tags/function/load.json`);
  assert.ok(load.values.includes('deep_expedition:start/setup'));

  const check = await readFile(`${start}check.mcfunction`, 'utf8');
  assert.match(check, /unless loaded[^]*start\/move[^]*tag @s remove/);

  const { predicate } = await readJson(`${own}predicate/dungeon_here.json`);
  const dungeons = await readJson(`${own}tags/worldgen/structure/dungeons.json`);
  for (const { id } of dungeons.values) assert.ok(predicate.structures.includes(id), id);
});

test('start functions only call functions that exist', async () => {
  const start = `${own}function/start/`;
  for (const file of await readdir(start)) {
    const lines = await readFile(`${start}${file}`, 'utf8');
    for (const [, path] of lines.matchAll(/function deep_expedition:([\w/]+)/g)) {
      await access(`${own}function/${path}.mcfunction`);
    }
  }
});

test("the pack's welcome replaces Terralith's", async () => {
  const { modules } = await readJson(`${root}overrides/config/terralith.json`);
  assert.equal(modules.intro_message, false);
  const welcome = await readFile(`${own}function/start/welcome.mcfunction`, 'utf8');
  for (const [, text] of welcome.matchAll(/^tellraw @s (.+)$/gm)) JSON.parse(String(text));
  assert.match(welcome, /"selector":"@s"/);
});
