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

type Stop = { id: string; name: string; dimension: string; hint: string } & Partial<{
  kills: number;
  boss: string;
  spot: { x: number; z: number };
}>;
const setup = await readFile(`${own}function/path/setup.mcfunction`, 'utf8');
const stops = [...setup.matchAll(/ stops\.\d+ set value (.+)$/gm)].map(
  ([, stop]) => JSON.parse(String(stop)) as Stop,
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
  for (const { id, boss, dimension } of stops) {
    if (boss || dimension !== 'minecraft:overworld' || id === 'stronghold') continue;
    const { values } = await readJson(`${own}tags/worldgen/structure/stop/${id}.json`);
    for (const place of values) assert.ok(predicate.structures.includes(place.id), place.id);
  }
});

test('functions only call functions that exist', async () => {
  const files = (await readdir(`${own}function`, { recursive: true })).filter((file) =>
    file.endsWith('.mcfunction'),
  );
  for (const file of files) {
    const lines = await readFile(`${own}function/${file}`, 'utf8');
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

test('the path has 11 stops, each with a way to finish it, a reward and a quest', async () => {
  assert.equal(stops.length, 11);
  let before = 'calling';
  for (const { id, kills, boss, spot, hint } of stops) {
    // A dungeon ends after enough monsters, a boss stop with the boss. Never both, never neither.
    assert.notEqual(kills === undefined, boss === undefined, id);
    assert.ok(hint, id);
    if (boss) await access(`${own}advancement/${boss}.json`);
    await access(`${own}loot_table/reward/${id}.json`);
    await access(`${own}advancement/path/${id}.json`);
    assert.deepEqual(allQuests.get(id).dependencies, [before]);
    before = id;
    if (spot) continue;

    const { values } = await readJson(`${own}tags/worldgen/structure/stop/${id}.json`);
    const { predicate } = await readJson(`${own}predicate/stop/${id}.json`);
    const places = values.map((value: { id: string }) => value.id);
    assert.deepEqual(predicate.structures, places, id);
    const find = await readJson(`${own}loot_table/find/${id}.json`);
    assert.deepEqual(valuesOf(find, 'destination'), [`deep_expedition:stop/${id}`]);
  }
});

test('the path statuses only change where docs/state-machines.md says', async () => {
  const changes: string[] = [];
  for (const folder of ['path', 'rebirth', 'start']) {
    for (const file of await readdir(`${own}function/${folder}`)) {
      const lines = await readFile(`${own}function/${folder}/${file}`, 'utf8');
      for (const [, status] of lines.matchAll(/players set @s de\.status (\d)/g)) {
        changes.push(`${folder}/${basename(file, '.mcfunction')} ${status}`);
      }
    }
  }
  assert.deepEqual(changes.sort(), [
    'path/arrived 3',
    'path/begin 0',
    'path/check_lost 1',
    'path/clear_one 0',
    'path/finish 4',
    'path/seek 1',
    'path/travel 2',
    'rebirth/restart 0',
  ]);
});

test('rebirth is only offered after the last stop, and asks before it resets anything', async () => {
  const second = await readFile(`${own}function/path/second.mcfunction`, 'utf8');
  assert.match(
    second,
    /de\.status matches 4 run return run function deep_expedition:rebirth\/offer/,
  );
  const offer = await readFile(`${own}function/rebirth/offer.mcfunction`, 'utf8');
  assert.match(offer, /rebirth matches 1 run function deep_expedition:rebirth\/ask/);
  assert.match(offer, /rebirth matches 2 run return run function deep_expedition:rebirth\/do/);

  const reset = await readFile(`${own}function/rebirth/reset.mcfunction`, 'utf8');
  for (const { id, boss } of stops) {
    assert.ok(reset.includes(`only deep_expedition:path/${id}\n`), id);
    if (boss) assert.ok(reset.includes(`only deep_expedition:${boss}\n`), boss);
  }
  for (const [, attribute, id] of powers.matchAll(/attribute @s (\S+) modifier add (\S+)/g)) {
    assert.ok(reset.includes(`attribute @s ${attribute} modifier remove ${id}\n`), id);
  }
});

test('players keep their items when they die', async () => {
  assert.match(setup, /^gamerule keepInventory true$/m);
});

test('a new player starts with every score the path compares', async () => {
  // A score without a value fails every "matches", which once made each stop look reached.
  const begin = await readFile(`${own}function/path/begin.mcfunction`, 'utf8');
  for (const score of ['stage', 'status', 'wait', 'kills', 'here', 'inside', 'save', 'rebirth']) {
    assert.match(begin, new RegExp(`players set @s de\\.${score} \\d`), score);
  }
});

test('changing the difficulty asks first and then resets everyone', async () => {
  const read = (name: string) => readFile(`${own}function/difficulty/${name}.mcfunction`, 'utf8');
  const watch = await read('watch');
  assert.ok(watch.indexOf('difficulty/set') < watch.indexOf('difficulty/ask'));
  assert.doesNotMatch(watch, /#run/);
  assert.match(await read('ask'), /Warning: this resets everyone's progress/);
  assert.match(
    await read('wait'),
    /new_difficulty=1\}\] run return run function \S+difficulty\/change/,
  );
  assert.match(await read('change'), /players add #run de\.n 1/);
  assert.match(await read('reset_player'), /function deep_expedition:rebirth\/reset/);
});

test('the map shows hostile mobs and players, not animals or items', async () => {
  const radar = await readJson(
    `${root}overrides/config/xaero/minimap/default_radar_categories_client.json`,
  );
  type Category = {
    name: string;
    settingOverrides: { displayed?: boolean };
    subCategories: Category[];
  };
  const hidden = (node: Category): string[] => [
    ...(node.settingOverrides.displayed === false ? [node.name.split('category_')[1]!] : []),
    ...node.subCategories.flatMap(hidden),
  ];
  assert.deepEqual(hidden(radar).sort(), ['friendly', 'items', 'other_entities']);
});

test('the packs have an icon for the launcher', async () => {
  const icon = await readFile(`${root}overrides/icon.png`);
  assert.equal(icon.subarray(1, 4).toString(), 'PNG');
});

test('Lite has the same version and never needs a mod it left out', async () => {
  const lite = 'instances/deep-expedition-lite/';
  const [full, small] = [
    await readJson(`${root}instance.json`),
    await readJson(`${lite}instance.json`),
  ];
  assert.equal(small.version, full.version);
  assert.equal(small.base, 'deep-expedition');
  assert.deepEqual(
    small.mods.filter((mod: string) => !full.mods.includes(mod)),
    [],
  );

  const missing =
    /"(terralith|tectonic|bettermineshafts|mns|mvs|towns_and_towers|roadweaver|simplyswords):/;
  const files = async (folder: string) =>
    (await readdir(folder, { recursive: true })).filter((file) => file.endsWith('.json'));
  for (const part of ['tweaks/', 'overrides/']) {
    const own = new Set(await files(lite + part));
    for (const file of new Set([...own, ...(await files(root + part))])) {
      // Tags mark each place as optional, so a missing mod is fine there.
      if (/[\\/]tags[\\/]/.test(file)) continue;
      const text = await readFile((own.has(file) ? lite : root) + part + file, 'utf8');
      assert.doesNotMatch(text, missing, file);
    }
  }
});

test('a checkpoint lights a lamp that cannot block the respawn', async () => {
  const save = await readFile(`${own}function/path/save.mcfunction`, 'utf8');
  assert.match(save, /spawnpoint @s ~ ~ ~\n[^]*function deep_expedition:path\/light_lamp/);
  for (const name of ['light_lamp', 'place_lamp']) {
    const lines = await readFile(`${own}function/path/${name}.mcfunction`, 'utf8');
    const blocks = [...lines.matchAll(/^setblock .+$/gm)].map(([line]) => line);
    for (const line of blocks) assert.match(line, /minecraft:light\[level=\d+\] keep$/);
  }
});

test('raider camps are on land and spread over the whole world', async () => {
  // A ring is measured from the middle of the world, and players can start far from it.
  const { placement } = await readJson(`${own}worldgen/structure_set/raider_camps.json`);
  assert.equal(placement.type, 'minecraft:random_spread');
  assert.ok(placement.spacing * 16 < 400);
  const camp = await readJson(`${own}worldgen/structure/raider_camp.json`);
  assert.equal(camp.biomes, '#deep_expedition:old_road_land');
  const land = await readJson(`${own}tags/worldgen/biome/old_road_land.json`);
  assert.doesNotMatch(JSON.stringify(land), /ocean|river/);
});
