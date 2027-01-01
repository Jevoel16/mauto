import { AppError } from './errors.ts';

export type Kind = 'mods' | 'resourcePacks' | 'shaderPacks';
export const KINDS: readonly Kind[] = ['mods', 'resourcePacks', 'shaderPacks'];

export type Instance = {
  title: string;
  version: string;
  summary: string;
  minecraft: string;
  /** Another instance whose overrides/ and tweaks/ this one starts from. */
  base?: string;
  /** Mods of our own, from mods/<name>/files/. */
  ownMods?: string[];
} & Record<Kind, string[]>;

const NAME = /^[a-z][a-z0-9-]{1,40}$/;
const ENTRY = /^[\w!$().+,"'-]+(@\S+)?$/;

export function checkName(name: string | undefined): string {
  if (!name || !NAME.test(name)) {
    throw new AppError(
      'Give an instance name in lowercase letters, numbers and hyphens, e.g. sky-farm.',
    );
  }
  return name;
}

export function parseInstance(json: string): Instance {
  let data: Record<string, unknown>;
  try {
    data = Object(JSON.parse(json));
  } catch {
    throw new AppError('instance.json is not valid JSON.');
  }
  const text = (key: string): string => {
    const value = data[key];
    if (typeof value !== 'string' || !value.trim()) {
      throw new AppError(`instance.json: "${key}" must be text.`);
    }
    return value;
  };
  const list = (key: Kind): string[] => {
    const value = data[key];
    if (!Array.isArray(value) || !value.every((v) => typeof v === 'string' && ENTRY.test(v))) {
      throw new AppError(`instance.json: "${key}" must list Modrinth slugs, e.g. "sodium".`);
    }
    return value;
  };
  if (data.base !== undefined) checkName(text('base'));
  const ownMods = (data.ownMods ?? []) as unknown;
  if (!Array.isArray(ownMods)) {
    throw new AppError('instance.json: "ownMods" must list folders in mods/.');
  }
  ownMods.forEach((name) => checkName(String(name)));
  return {
    ...(data.base === undefined ? {} : { base: text('base') }),
    ...(ownMods.length === 0 ? {} : { ownMods: ownMods as string[] }),
    title: text('title'),
    version: text('version'),
    summary: text('summary'),
    minecraft: text('minecraft'),
    mods: list('mods'),
    resourcePacks: list('resourcePacks'),
    shaderPacks: list('shaderPacks'),
  };
}
