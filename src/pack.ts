import { isDeepStrictEqual } from 'node:util';
import { strFromU8, strToU8, zipSync, type Zippable } from 'fflate';
import { AppError } from './errors.ts';
import type { Instance } from './instance.ts';
import { requestedFrom, type Lock } from './resolve.ts';

/** File contents by path, with forward slashes. */
export type Files = Record<string, Uint8Array>;

// A fixed date makes the same input give the same file.
const ZIP_OPTIONS = { mtime: new Date(2020, 0, 1) };
const json = (value: unknown): Uint8Array => strToU8(JSON.stringify(value, null, 2) + '\n');

function checkFiles(folder: string, files: Files): void {
  for (const [path, content] of Object.entries(files)) {
    if (!/^(data|assets)\/[a-z0-9_.-]+\/./.test(path)) {
      throw new AppError(
        `${folder}/${path}: put it in data/<namespace>/ or assets/<namespace>/, in lowercase.`,
      );
    }
    if (!/\.(json|mcmeta)$/.test(path)) continue;
    try {
      JSON.parse(strFromU8(content));
    } catch (error) {
      throw new AppError(`${folder}/${path} is not valid JSON: ${(error as Error).message}`);
    }
  }
}

/** Zips one of our own mods. Like the tweaks it has no Java code, but it brings its own fabric.mod.json. */
export function buildOwnMod(name: string, files: Files): { file: string; jar: Uint8Array } {
  const { 'fabric.mod.json': about, ...rest } = files;
  if (!about) throw new AppError(`mods/${name}/files/ needs a fabric.mod.json.`);
  checkFiles(`mods/${name}/files`, rest);
  const { version } = JSON.parse(strFromU8(about)) as { version: string };
  return { file: `${name}-${version}.jar`, jar: zipSync(files, ZIP_OPTIONS) };
}

/** Zips tweaks/ into a Fabric mod with no Java code: only data and assets. */
export function buildTweaks(name: string, instance: Instance, tweaks: Files): Uint8Array {
  checkFiles('tweaks', tweaks);
  const mod = {
    schemaVersion: 1,
    id: `${name}-tweaks`,
    version: instance.version,
    name: `${instance.title} tweaks`,
    description: `The quests, loot, recipes and other changes made for ${instance.title}. ${instance.summary}`,
    authors: ['Sprucetrap'],
    environment: '*',
    depends: { minecraft: instance.minecraft, 'fabric-api': '*' },
  };
  return zipSync({ 'fabric.mod.json': json(mod), ...tweaks }, ZIP_OPTIONS);
}

/** The pack's file name, e.g. DeepExpedition-v2.1.2.mrpack. */
export function packFileName({ title, version }: Instance): string {
  const words = title.replace(/['’]/g, '').match(/[\p{L}\p{N}]+/gu) ?? ['Pack'];
  const name = words.map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join('');
  return `${name}-v${version.replace(/[^\w.+-]/g, '-')}.mrpack`;
}

/** Builds the .mrpack: links to the Modrinth files, plus our own files under overrides/. */
export function buildPack(
  name: string,
  instance: Instance,
  lock: Lock,
  overrides: Files,
  tweaks: Files,
  ownMods: Record<string, Files> = {},
): Uint8Array {
  if (
    lock.minecraft !== instance.minecraft ||
    !isDeepStrictEqual(lock.requested, requestedFrom(instance))
  ) {
    throw new AppError(`instance.json changed since the last lock. Run: lock ${name}`);
  }

  const zip: Zippable = {
    'modrinth.index.json': json({
      formatVersion: 1,
      game: 'minecraft',
      versionId: instance.version,
      name: instance.title,
      summary: instance.summary,
      files: lock.files.map((file) => ({
        path: file.path,
        hashes: { sha1: file.sha1, sha512: file.sha512 },
        downloads: [file.url],
        fileSize: file.size,
      })),
      dependencies: { minecraft: lock.minecraft, 'fabric-loader': lock.fabricLoader },
    }),
  };
  for (const [path, content] of Object.entries(overrides)) zip[`overrides/${path}`] = content;
  for (const [id, files] of Object.entries(ownMods)) {
    const { file, jar } = buildOwnMod(id, files);
    zip[`overrides/mods/${file}`] = jar;
  }
  if (Object.keys(tweaks).length > 0) {
    if (!lock.files.some((file) => file.slug === 'fabric-api')) {
      throw new AppError('tweaks/ needs Fabric API. Add "fabric-api" to mods in instance.json.');
    }
    // The base's name stays, because guide books are tied to the ID of the tweaks mod.
    const id = instance.base ?? name;
    zip[`overrides/mods/${id}-tweaks.jar`] = buildTweaks(id, instance, tweaks);
  }
  return zipSync(zip, ZIP_OPTIONS);
}
