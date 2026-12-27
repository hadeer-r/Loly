import type { OrdersQuery } from '../orders.types';

export const orderKeys = {
  all: ['admin', 'orders'] as const,
  list: (query: OrdersQuery) => ['admin', 'orders', 'list', query] as const,
  details: (id: string) => ['admin', 'orders', 'detail', id] as const,
};
