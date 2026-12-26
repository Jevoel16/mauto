import { AppError } from './errors.ts';
import { KINDS, type Instance, type Kind } from './instance.ts';
import type { Api, Version } from './modrinth.ts';

export type LockedFile = {
  slug: string;
  version: string;
  path: string;
  url: string;
  size: number;
  sha1: string;
  sha512: string;
  neededBy?: string;
};

export type Lock = {
  minecraft: string;
  fabricLoader: string;
  requested: Record<Kind, string[]>;
  files: LockedFile[];
};

type Want = { ref: string; kind: Kind; pin?: string; versionId?: string; neededBy?: string };
type Pick = { version: Version; want: Want };

const FOLDERS: Record<Kind, string> = {
  mods: 'mods',
  resourcePacks: 'resourcepacks',
  shaderPacks: 'shaderpacks',
};
const STABILITY = { release: 0, beta: 1, alpha: 2 };

export const requestedFrom = (instance: Instance): Record<Kind, string[]> => ({
  mods: instance.mods,
  resourcePacks: instance.resourcePacks,
  shaderPacks: instance.shaderPacks,
});

/** The newest release, or the newest beta or alpha when there is no release. */
export function newest(versions: Version[]): Version | undefined {
  return versions.toSorted(
    (a, b) =>
      STABILITY[a.version_type] - STABILITY[b.version_type] ||
      Date.parse(b.date_published) - Date.parse(a.date_published),
  )[0];
}

/** Picks a version for every requested project and everything those need, with notes on doubtful picks. */
export async function resolve(
  instance: Instance,
  api: Api,
): Promise<{ lock: Lock; notes: string[] }> {
  const { minecraft } = instance;

  async function pick(want: Want): Promise<Pick> {
    if (want.versionId) return { want, version: await api.version(want.versionId) };
    const all = await api.versions(want.ref, want.kind, minecraft);
    const version = want.pin
      ? all.find((v) => v.id === want.pin || v.version_number === want.pin)
      : newest(all);
    if (!version) {
      const pinned = want.pin ? ` version ${want.pin}` : '';
      const by = want.neededBy ? ` (needed by ${want.neededBy})` : '';
      const target = want.kind === 'mods' ? `Fabric ${minecraft}` : `Minecraft ${minecraft}`;
      throw new AppError(`${want.ref}${by} has no${pinned} file for ${target} on Modrinth.`);
    }
    return { want, version };
  }

  const picks = new Map<string, Pick>();
  let wants: Want[] = KINDS.flatMap((kind) =>
    instance[kind].map((entry) => {
      const [ref = '', ...pin] = entry.split('@');
      return { ref, kind, pin: pin.join('@') || undefined };
    }),
  );

  while (wants.length > 0) {
    const next = new Map<string, Want>();
    for (const found of await Promise.all(wants.map(pick))) {
      if (picks.has(found.version.project_id)) continue;
      picks.set(found.version.project_id, found);
      for (const dep of found.version.dependencies) {
        if (dep.dependency_type !== 'required') continue;
        const neededBy = found.want.ref;
        if (dep.project_id) {
          next.set(dep.project_id, { ref: dep.project_id, kind: 'mods', neededBy });
        } else if (dep.version_id) {
          next.set(dep.version_id, {
            ref: dep.version_id,
            kind: 'mods',
            versionId: dep.version_id,
            neededBy,
          });
        } else {
          throw new AppError(
            `${neededBy} needs ${dep.file_name ?? 'a file'}, which isn't on Modrinth.`,
          );
        }
      }
    }
    wants = [...next.values()].filter((want) => !picks.has(want.ref));
  }

  const projects = picks.size > 0 ? await api.projects([...picks.keys()]) : [];
  const slugs = new Map(projects.map((p) => [p.id, p.slug]));
  const nameOf = (id: string): string => slugs.get(id) ?? id;

  for (const [id, { version }] of picks) {
    for (const dep of version.dependencies) {
      if (dep.dependency_type !== 'incompatible' || !dep.project_id) continue;
      const other = picks.get(dep.project_id);
      if (other && (!dep.version_id || dep.version_id === other.version.id)) {
        throw new AppError(
          `${nameOf(id)} doesn't work with ${nameOf(dep.project_id)}. Remove one of them.`,
        );
      }
    }
  }

  // Authors often leave an old exact version here, so report it instead of obeying it.
  const notes = new Set<string>();
  for (const [id, { version }] of picks) {
    for (const dep of version.dependencies) {
      if (dep.dependency_type !== 'required' || !dep.project_id || !dep.version_id) continue;
      const other = picks.get(dep.project_id);
      if (!other || other.want.pin || other.version.id === dep.version_id) continue;
      const slug = nameOf(dep.project_id);
      const asked = (await api.version(dep.version_id)).version_number;
      notes.add(
        `${nameOf(id)} asks for ${slug}@${asked}, but ${other.version.version_number} was picked.`,
      );
    }
  }

  const files = [...picks].map(([id, found]) => lockFile(nameOf(id), found, nameOf));
  files.sort((a, b) => (a.path < b.path ? -1 : 1));
  const lock: Lock = {
    minecraft,
    fabricLoader: await api.fabricLoader(minecraft),
    requested: requestedFrom(instance),
    files,
  };
  return { lock, notes: [...notes] };
}

function lockFile(slug: string, { version, want }: Pick, nameOf: (id: string) => string) {
  const file = version.files.find((f) => f.primary) ?? version.files[0];
  if (!file) throw new AppError(`${slug} ${version.version_number} has no file on Modrinth.`);
  // The launcher writes to this path, so a name with a folder in it could escape the instance.
  if (/[\\/:]|^\.+$/.test(file.filename)) {
    throw new AppError(`${slug} has an unsafe file name: ${file.filename}`);
  }
  if (!file.url.startsWith('https://cdn.modrinth.com/')) {
    throw new AppError(`${slug} points outside Modrinth: ${file.url}`);
  }
  const locked: LockedFile = {
    slug,
    version: version.version_number,
    path: `${FOLDERS[want.kind]}/${file.filename}`,
    url: file.url,
    size: file.size,
    sha1: file.hashes.sha1,
    sha512: file.hashes.sha512,
  };
  if (want.neededBy) locked.neededBy = nameOf(want.neededBy);
  return locked;
}
