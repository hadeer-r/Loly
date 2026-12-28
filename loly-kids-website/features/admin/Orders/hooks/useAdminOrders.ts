'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminOrdersApi } from '../api/orders.api';
import { orderKeys } from '../utils/orders.keys';
import type { OrdersQuery } from '../orders.types';

export const useAdminOrders = (query: OrdersQuery) =>
  useQuery({
    queryKey: orderKeys.list(query),
    queryFn: ({ signal }) => getAdminOrdersApi({ query, signal }),
    staleTime: 60_000,
  });
