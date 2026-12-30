import type { BuyGetOffersQuery } from '../buyGet.types';

export const buyGetKeys = {
  all: ['buyGet'] as const,
  list: (query: BuyGetOffersQuery) => ['buyGet', 'list', query] as const,
  detail: (id: string) => ['buyGet', 'detail', id] as const,
};
