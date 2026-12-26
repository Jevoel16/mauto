import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { test } from 'node:test';
import { parseGoals, parseTheme, progressText } from '../docs/saved.js';

const instance = 'instances/deep-expedition/';
const advancements = `${instance}tweaks/data/deep_expedition/advancement/`;
const page = await readFile('docs/index.html', 'utf8');

test('the saved theme is light, dark or the device setting', () => {
  assert.equal(parseTheme('light'), 'light');
  assert.equal(parseTheme('dark'), 'dark');
  for (const value of [null, '', 'blue']) assert.equal(parseTheme(value), 'system');
});

test('saved goals ignore broken data and unknown goals', () => {
  assert.deepEqual([...parseGoals('["crypt","gone"]', ['crypt', 'nether'])], ['crypt']);
  for (const value of [null, '{', '5', '{}']) assert.equal(parseGoals(value, ['crypt']).size, 0);
});

test('progress says when every goal is done', () => {
  assert.equal(progressText(3, 12), '3 of 12 goals');
  assert.equal(progressText(12, 12), 'Expedition complete');
});

test('the site lists the same goals and version as the pack', async () => {
  const files = (await readdir(advancements)).filter((file) => file !== 'root.json');
  for (const file of files) {
    const goal = JSON.parse(await readFile(advancements + file, 'utf8'));
    const label = new RegExp(`value="${file.replace('.json', '')}"[\\s\\S]*?<b\\s*>([^<]*)<`);
    assert.equal(page.match(label)?.[1]?.replace(/\s+/g, ' ').trim(), goal.display.title, file);
  }
  assert.equal(page.match(/type="checkbox"/g)?.length, files.length);
  const { version } = JSON.parse(await readFile(`${instance}instance.json`, 'utf8'));
  assert.match(page, new RegExp(`id="pack-version">${version.replaceAll('.', '\\.')}<`));
});
