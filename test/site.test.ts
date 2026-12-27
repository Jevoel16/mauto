import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import { test } from 'node:test';
import { parseGoals, parseTheme, progressText } from '../docs/saved.js';

const instance = 'instances/deep-expedition/';
const quests = `${instance}overrides/config/heracles/quests/`;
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

const { version } = JSON.parse(await readFile(`${instance}instance.json`, 'utf8'));
const siteVersion = page.match(/id="pack-version">([^<]*)</)?.[1];
const skip = version !== siteVersion && `the site still covers ${siteVersion}, the released pack`;

test('the site lists the same goals as the pack', { skip }, async () => {
  const files = (await readdir(quests, { recursive: true })).filter((f) => f.endsWith('.json'));
  for (const file of files) {
    const { display } = JSON.parse(await readFile(quests + file, 'utf8'));
    const label = new RegExp(`value="${basename(file, '.json')}"[\\s\\S]*?<b\\s*>([^<]*)<`);
    assert.equal(page.match(label)?.[1]?.replace(/\s+/g, ' ').trim(), display.title, file);
  }
  assert.equal(page.match(/type="checkbox"/g)?.length, files.length);
});
