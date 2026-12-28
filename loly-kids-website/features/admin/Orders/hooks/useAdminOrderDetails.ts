'use client';

import { useQuery } from '@tanstack/react-query';
import { getAdminOrderDetailsApi } from '../api/orders.api';
import { orderKeys } from '../utils/orders.keys';

export const useAdminOrderDetails = (id: string, enabled: boolean) =>
  useQuery({
    queryKey: orderKeys.details(id),
    queryFn: ({ signal }) => getAdminOrderDetailsApi({ id, signal }),
    enabled,
    staleTime: 60_000,
  });
