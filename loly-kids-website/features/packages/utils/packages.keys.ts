import type { PackagesQuery } from '../packages.types';

export const packageKeys = {
  all: ['packages'] as const,
  list: (query: PackagesQuery) => ['packages', 'list', query] as const,
  detail: (id: string) => ['packages', 'detail', id] as const,
};
