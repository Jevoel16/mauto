import { AppError } from './errors.ts';
import type { Kind } from './instance.ts';

export type Dependency = {
  project_id: string | null;
  version_id: string | null;
  file_name: string | null;
  dependency_type: 'required' | 'optional' | 'incompatible' | 'embedded';
};

export type VersionFile = {
  url: string;
  filename: string;
  primary: boolean;
  size: number;
  hashes: { sha1: string; sha512: string };
};

export type Version = {
  id: string;
  project_id: string;
  version_number: string;
  version_type: 'release' | 'beta' | 'alpha';
  date_published: string;
  files: VersionFile[];
  dependencies: Dependency[];
};

export type Project = { id: string; slug: string };

export type SearchHit = {
  slug: string;
  title: string;
  description: string;
  downloads: number;
  license: string;
};

export type SearchType = 'mod' | 'resourcepack' | 'shader';

/** The calls the resolver needs, so tests can pass a fake. */
export type Api = {
  versions(project: string, kind: Kind, minecraft: string): Promise<Version[]>;
  version(id: string): Promise<Version>;
  projects(ids: string[]): Promise<Project[]>;
  fabricLoader(minecraft: string): Promise<string>;
};

const LOADERS: Record<Kind, string> = {
  mods: 'fabric',
  resourcePacks: 'minecraft',
  shaderPacks: 'iris',
};

async function getJson<T>(base: string, path: string, query: Record<string, string>): Promise<T> {
  const url = new URL(path, base);
  url.search = new URLSearchParams(query).toString();
  let response: Response;
  try {
    response = await fetch(url, {
      headers: { 'User-Agent': 'mauto/0.0.0' },
      signal: AbortSignal.timeout(20_000),
    });
  } catch {
    throw new AppError(`Couldn't reach ${url.host}. Check your connection and try again.`);
  }
  if (response.status === 404) throw new AppError(`Not found on ${url.host}: ${path}`);
  if (response.status === 429) {
    throw new AppError(`${url.host} is limiting requests. Wait a minute and try again.`);
  }
  if (!response.ok) throw new AppError(`${url.host} answered ${response.status} for ${path}`);
  return (await response.json()) as T;
}

const modrinth = <T>(path: string, query: Record<string, string> = {}): Promise<T> =>
  getJson<T>('https://api.modrinth.com', `/v2/${path}`, query);

export const api: Api = {
  versions: (project, kind, minecraft) =>
    modrinth(`project/${encodeURIComponent(project)}/version`, {
      loaders: JSON.stringify([LOADERS[kind]]),
      game_versions: JSON.stringify([minecraft]),
      include_changelog: 'false',
    }),
  version: (id) => modrinth(`version/${encodeURIComponent(id)}`),
  projects: (ids) => modrinth('projects', { ids: JSON.stringify(ids) }),
  async fabricLoader(minecraft) {
    const builds = await getJson<{ loader: { version: string; stable: boolean } }[]>(
      'https://meta.fabricmc.net',
      `/v2/versions/loader/${encodeURIComponent(minecraft)}`,
      {},
    );
    const build = builds.find((b) => b.loader.stable) ?? builds[0];
    if (!build) throw new AppError(`Fabric doesn't support Minecraft ${minecraft}.`);
    return build.loader.version;
  },
};

export async function search(
  query: string,
  type: SearchType,
  minecraft: string,
  limit: number,
): Promise<SearchHit[]> {
  const facets = [[`project_type:${type}`], [`versions:${minecraft}`]];
  if (type === 'mod') facets.push(['categories:fabric']);
  const result = await modrinth<{ hits: SearchHit[] }>('search', {
    query,
    facets: JSON.stringify(facets),
    limit: String(limit),
  });
  return result.hits;
}
