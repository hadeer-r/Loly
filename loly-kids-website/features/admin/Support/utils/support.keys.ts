import type { SupportQuery } from '../support.types';

export const supportKeys = {
  all: ['admin', 'support'] as const,
  list: (query: SupportQuery) => [...supportKeys.all, query] as const,
};
