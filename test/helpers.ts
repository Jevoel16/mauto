import type { Instance } from '../src/instance.ts';
import type { Api, Dependency, Version } from '../src/modrinth.ts';

export const instance = (changes: Partial<Instance> = {}): Instance => ({
  title: 'Sky Farm',
  version: '1.0.0',
  summary: 'Farm in the sky.',
  minecraft: '1.21.1',
  mods: [],
  resourcePacks: [],
  shaderPacks: [],
  ...changes,
});

export const version = (project: string, changes: Partial<Version> = {}): Version => ({
  id: `${project}-v1`,
  project_id: project,
  version_number: '1.0',
  version_type: 'release',
  date_published: '2026-01-01T00:00:00Z',
  files: [
    {
      url: `https://cdn.modrinth.com/data/${project}.jar`,
      filename: `${project}.jar`,
      primary: true,
      size: 10,
      hashes: { sha1: 'a', sha512: 'b' },
    },
  ],
  dependencies: [],
  ...changes,
});

export const dep = (
  type: Dependency['dependency_type'],
  changes: Partial<Dependency>,
): Dependency => ({
  project_id: null,
  version_id: null,
  file_name: null,
  dependency_type: type,
  ...changes,
});

export const fakeApi = (all: Version[]): Api => ({
  versions: async (project) => all.filter((v) => v.project_id === project),
  version: async (id) => all.find((v) => v.id === id)!,
  projects: async (ids) => ids.map((id) => ({ id, slug: id })),
  fabricLoader: async () => '0.20.1',
});
