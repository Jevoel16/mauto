import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkName, parseInstance } from '../src/instance.ts';
import { instance } from './helpers.ts';

test('reads a valid instance', () => {
  const input = instance({ mods: ['sodium', 'lithium@1.2+build'] });
  assert.deepEqual(parseInstance(JSON.stringify(input)), input);
});

test('rejects broken JSON, missing text and bad lists', () => {
  assert.throws(() => parseInstance('{'), /not valid JSON/);
  assert.throws(() => parseInstance('null'), /"title" must be text/);
  assert.throws(() => parseInstance(JSON.stringify(instance({ title: ' ' }))), /"title"/);
  assert.throws(() => parseInstance(JSON.stringify(instance({ mods: ['../x'] }))), /"mods"/);
});

test('rejects names that could leave the instances folder', () => {
  assert.equal(checkName('sky-farm'), 'sky-farm');
  for (const name of [undefined, '', '../x', 'Sky', 'a/b']) {
    assert.throws(() => checkName(name), /instance name/);
  }
});

test('an instance can start from the files of another one', () => {
  const lite = instance({ base: 'sky-farm' });
  assert.deepEqual(parseInstance(JSON.stringify(lite)), lite);
  assert.throws(() => parseInstance(JSON.stringify({ ...lite, base: '../x' })), /instance name/);
});
