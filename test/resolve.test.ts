import assert from 'node:assert/strict';
import { test } from 'node:test';
import { newest, resolve } from '../src/resolve.ts';
import { dep, fakeApi, instance, version } from './helpers.ts';

test('prefers the newest release over a newer beta', () => {
  const old = version('a', { id: 'old' });
  const release = version('a', { id: 'release', date_published: '2026-02-01T00:00:00Z' });
  const beta = version('a', {
    id: 'beta',
    version_type: 'beta',
    date_published: '2026-03-01T00:00:00Z',
  });
  assert.equal(newest([beta, old, release])?.id, 'release');
  assert.equal(newest([beta])?.id, 'beta');
  assert.equal(newest([]), undefined);
});

test('adds what mods need once, even in a circle, and skips optional ones', async () => {
  const api = fakeApi([
    version('a', {
      dependencies: [dep('required', { project_id: 'lib' }), dep('optional', { project_id: 'x' })],
    }),
    version('b', { dependencies: [dep('required', { version_id: 'lib-v1' })] }),
    version('lib', { dependencies: [dep('required', { project_id: 'a' })] }),
  ]);
  const { lock } = await resolve(instance({ mods: ['a', 'b'] }), api);
  assert.deepEqual(
    lock.files.map((f) => [f.path, f.neededBy]),
    [
      ['mods/a.jar', undefined],
      ['mods/b.jar', undefined],
      ['mods/lib.jar', 'a'],
    ],
  );
});

test('uses a pinned version, also when another mod needs that project', async () => {
  const api = fakeApi([
    version('a', { dependencies: [dep('required', { project_id: 'lib' })] }),
    version('lib', { id: 'new', version_number: '2.0', date_published: '2026-05-01T00:00:00Z' }),
    version('lib', { id: 'old', version_number: '1.0' }),
  ]);
  const { lock } = await resolve(instance({ mods: ['a', 'lib@1.0'] }), api);
  assert.equal(lock.files.find((f) => f.slug === 'lib')?.version, '1.0');
});

test('notes an exact version that was not picked, unless the user pinned one', async () => {
  const api = fakeApi([
    version('iris', {
      dependencies: [dep('required', { project_id: 'sodium', version_id: 'old' })],
    }),
    version('sodium', { id: 'old', version_number: '1.0' }),
    version('sodium', { id: 'new', version_number: '2.0', date_published: '2026-05-01T00:00:00Z' }),
  ]);
  const run = async (mods: string[]) => (await resolve(instance({ mods }), api)).notes;
  assert.deepEqual(await run(['iris']), ['iris asks for sodium@1.0, but 2.0 was picked.']);
  assert.deepEqual(await run(['iris', 'sodium@1.0']), []);
});

test('puts resource packs and shaders in their own folders', async () => {
  const api = fakeApi([version('pack'), version('shader')]);
  const { lock } = await resolve(
    instance({ resourcePacks: ['pack'], shaderPacks: ['shader'] }),
    api,
  );
  assert.deepEqual(
    lock.files.map((f) => f.path),
    ['resourcepacks/pack.jar', 'shaderpacks/shader.jar'],
  );
});

test('stops on missing, external and incompatible mods', async () => {
  const run = (mods: string[], ...all: ReturnType<typeof version>[]) =>
    resolve(instance({ mods }), fakeApi(all));
  await assert.rejects(run(['gone']), /gone.*no file for Fabric 1\.21\.1/);
  await assert.rejects(
    run(['a'], version('a', { dependencies: [dep('required', { file_name: 'x.jar' })] })),
    /x\.jar, which isn't on Modrinth/,
  );
  await assert.rejects(
    run(
      ['a', 'b'],
      version('a', { dependencies: [dep('incompatible', { project_id: 'b' })] }),
      version('b'),
    ),
    /a doesn't work with b/,
  );
});

test('refuses unsafe file names and other hosts', async () => {
  const file = version('a').files[0]!;
  const run = (changes: Partial<typeof file>) =>
    resolve(
      instance({ mods: ['a'] }),
      fakeApi([version('a', { files: [{ ...file, ...changes }] })]),
    );
  await assert.rejects(run({ filename: '../evil.jar' }), /unsafe file name/);
  await assert.rejects(run({ url: 'https://example.com/a.jar' }), /outside Modrinth/);
});
