import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parseArgs } from 'node:util';
import { AppError } from './errors.ts';
import { checkName, parseInstance, type Instance } from './instance.ts';
import { api, search, type SearchType } from './modrinth.ts';
import { buildOwnMod, buildPack, packFileName, type Files } from './pack.ts';
import { resolve, type Lock } from './resolve.ts';

const ROOT = join(import.meta.dirname, '..');
const USAGE = `mauto <command>

  search <words> [--type mod|resourcepack|shader] [--mc 1.21.1] [--limit 10]
  new <name>      copy template/ to instances/<name>/
  lock <name>     pick versions and dependencies on Modrinth
  build <name>    write build/<Title>-v<version>.mrpack
  mod <name>      write build/<name>-<version>.jar from mods/<name>/files/`;

function folderOf(name: string): string {
  const folder = name === 'template' ? join(ROOT, name) : join(ROOT, 'instances', name);
  if (!existsSync(folder)) throw new AppError(`No instance called ${name}. Run: new ${name}`);
  return folder;
}

async function readInstance(folder: string): Promise<Instance> {
  return parseInstance(await readFile(join(folder, 'instance.json'), 'utf8'));
}

async function readFiles(folder: string): Promise<Files> {
  if (!existsSync(folder)) return {};
  const entries = await readdir(folder, { recursive: true, withFileTypes: true });
  const paths = entries
    .filter((entry) => entry.isFile() && entry.name !== '.gitkeep')
    .map((entry) => join(entry.parentPath, entry.name))
    .sort();
  const files: Files = {};
  for (const path of paths) {
    files[relative(folder, path).split(sep).join('/')] = await readFile(path);
  }
  return files;
}

async function runSearch(words: string[], options: Record<string, string>): Promise<void> {
  const type = options.type ?? 'mod';
  if (type !== 'mod' && type !== 'resourcepack' && type !== 'shader') {
    throw new AppError('--type must be mod, resourcepack or shader.');
  }
  const limit = Number(options.limit ?? 10);
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new AppError('--limit must be a whole number from 1 to 100.');
  }
  const hits = await search(
    words.join(' '),
    type satisfies SearchType,
    options.mc ?? '1.21.1',
    limit,
  );
  if (hits.length === 0) console.log('Nothing found. Try other words.');
  for (const hit of hits) {
    console.log(`${hit.slug}  (${hit.downloads.toLocaleString('en')} downloads, ${hit.license})`);
    console.log(`  ${hit.title}: ${hit.description}`);
  }
}

async function runNew(name: string): Promise<void> {
  const folder = join(ROOT, 'instances', name);
  if (name === 'template' || existsSync(folder)) throw new AppError(`${name} already exists.`);
  await cp(join(ROOT, 'template'), folder, { recursive: true });
  console.log(
    `Created instances/${name}. Fill in brief.md and instance.json, then run: lock ${name}`,
  );
}

async function runLock(name: string): Promise<void> {
  const folder = folderOf(name);
  const { lock, notes } = await resolve(await readInstance(folder), api);
  await writeFile(join(folder, 'instance.lock.json'), JSON.stringify(lock, null, 2) + '\n');
  for (const file of lock.files) {
    console.log(`${file.slug} ${file.version}${file.neededBy ? `  (for ${file.neededBy})` : ''}`);
  }
  for (const note of notes) console.log(`Note: ${note}`);
  console.log(`Locked ${lock.files.length} files for Minecraft ${lock.minecraft}.`);
}

async function readOwnMod(name: string): Promise<Files> {
  const folder = join(ROOT, 'mods', name, 'files');
  if (!existsSync(folder)) throw new AppError(`No mod called ${name} in mods/.`);
  return readFiles(folder);
}

async function runMod(name: string): Promise<void> {
  const { file, jar } = buildOwnMod(name, await readOwnMod(name));
  await mkdir(join(ROOT, 'build'), { recursive: true });
  await writeFile(join(ROOT, 'build', file), jar);
  console.log(`Wrote ${join(ROOT, 'build', file)}`);
}

async function runBuild(name: string): Promise<void> {
  const folder = folderOf(name);
  const lockPath = join(folder, 'instance.lock.json');
  if (!existsSync(lockPath)) throw new AppError(`Nothing locked yet. Run: lock ${name}`);
  const instance = await readInstance(folder);
  const lock = JSON.parse(await readFile(lockPath, 'utf8')) as Lock;
  // Files of the instance itself win over the same files in its base.
  const readBoth = async (part: string): Promise<Files> => ({
    ...(instance.base ? await readFiles(join(folderOf(instance.base), part)) : {}),
    ...(await readFiles(join(folder, part))),
  });
  const pack = buildPack(
    name,
    instance,
    lock,
    await readBoth('overrides'),
    await readBoth('tweaks'),
    Object.fromEntries(
      await Promise.all(
        (instance.ownMods ?? []).map(async (id) => [id, await readOwnMod(id)] as const),
      ),
    ),
  );
  await mkdir(join(ROOT, 'build'), { recursive: true });
  const output = join(ROOT, 'build', packFileName(instance));
  await writeFile(output, pack);
  const megabytes = lock.files.reduce((sum, file) => sum + file.size, 0) / 1e6;
  console.log(`Wrote ${output}`);
  console.log(
    `${lock.files.length} Modrinth files, ${megabytes.toFixed(1)} MB for the launcher to download.`,
  );
}

async function main(): Promise<void> {
  const { positionals, values } = parseArgs({
    allowPositionals: true,
    options: { type: { type: 'string' }, mc: { type: 'string' }, limit: { type: 'string' } },
  });
  const [command, ...rest] = positionals;
  switch (command) {
    case 'search':
      return runSearch(rest, { ...values });
    case 'new':
      return runNew(checkName(rest[0]));
    case 'lock':
      return runLock(checkName(rest[0]));
    case 'build':
      return runBuild(checkName(rest[0]));
    case 'mod':
      return runMod(checkName(rest[0]));
    default:
      throw new AppError(USAGE);
  }
}

try {
  await main();
} catch (error) {
  const badFlag = error instanceof TypeError && 'code' in error;
  console.error(error instanceof AppError || badFlag ? error.message : error);
  process.exitCode = 1;
}
