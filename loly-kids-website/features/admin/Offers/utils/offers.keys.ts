import type { OffersQuery } from '../offers.types';

export const adminOfferKeys = {
  all: ['admin', 'offers'] as const,
  list: (query: OffersQuery) => ['admin', 'offers', 'list', query] as const,
  details: (id: string) => ['admin', 'offers', 'detail', id] as const,
};
